package business.order;

import api.ApiException;
import business.BookstoreDbException;
import business.JdbcUtils;
import business.book.Book;
import business.book.BookDao;
import business.cart.ShoppingCart;
import business.cart.ShoppingCartItem;
import business.customer.Customer;
import business.customer.CustomerDao;
import business.customer.CustomerForm;

import java.sql.Connection;
import java.sql.SQLException;
import java.time.DateTimeException;
import java.time.YearMonth;
import java.util.Date;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

public class DefaultOrderService implements OrderService {

	private BookDao bookDao;
    private OrderDao orderDao;
    private LineItemDao lineItemDao;
    private CustomerDao customerDao;
	public void setBookDao(BookDao bookDao) {
		this.bookDao = bookDao;
	}
    public void setOrderDao(OrderDao orderDao) {
        this.orderDao = orderDao;
    }

    public void setLineItemDao(LineItemDao lineItemDao) {
        this.lineItemDao = lineItemDao;
    }

    public void setCustomerDao(CustomerDao customerDao) {
        this.customerDao = customerDao;
    }
	@Override
	public OrderDetails getOrderDetails(long orderId) {
        Order order = orderDao.findByOrderId(orderId);
        Customer customer = customerDao.findByCustomerId(order.customerId());
        List<LineItem> lineItems = lineItemDao.findByOrderId(orderId);
        List<Book> books = lineItems
                .stream()
                .map(lineItem -> bookDao.findByBookId(lineItem.bookId()))
                .toList();
        return new OrderDetails(order, customer, lineItems, books);
	}

	@Override
    public long placeOrder(CustomerForm customerForm, ShoppingCart cart) {

		validateCustomer(customerForm);
		validateCart(cart);

        try (Connection connection = JdbcUtils.getConnection()) {
            Date ccExpDate = getCardExpirationDate(
                    customerForm.getCcExpiryMonth(),
                    customerForm.getCcExpiryYear());
            return performPlaceOrderTransaction(
                    customerForm.getName(),
                    customerForm.getAddress(),
                    customerForm.getPhone(),
                    customerForm.getEmail(),
                    customerForm.getCcNumber(),
                    ccExpDate, cart, connection);
        } catch (SQLException e) {
            throw new BookstoreDbException("Error during close connection for customer order", e);
        }

    }
    private Date getCardExpirationDate(String monthString, String yearString) {
        if (monthString == null || yearString == null) {
            throw new ApiException.InvalidParameter("Invalid expiry date");
        }
        try {
            int month = Integer.parseInt(monthString);
            int year = Integer.parseInt(yearString);
            if (month < 1 || month > 12) {
                throw new ApiException.InvalidParameter("Invalid expiry date");
            }
            YearMonth ym = YearMonth.of(year, month);
            YearMonth now = YearMonth.now();
            if (ym.isBefore(now)) {
                throw new ApiException.InvalidParameter("Card has expired");
            }
            java.time.LocalDate lastDay = ym.atEndOfMonth();
            return java.sql.Date.valueOf(lastDay);
        } catch (NumberFormatException | DateTimeException e) {
            throw new ApiException.InvalidParameter("Invalid expiry date");
        }
    }

    private long performPlaceOrderTransaction(
            String name, String address, String phone,
            String email, String ccNumber, Date date,
            ShoppingCart cart, Connection connection) {
        try {
            connection.setAutoCommit(false);
            long customerId = customerDao.create(
                    connection, name, address, phone, email,
                    ccNumber, date);
            long customerOrderId = orderDao.create(
                    connection,
                    cart.getComputedSubtotal() + cart.getSurcharge(),
                    generateConfirmationNumber(), customerId);
            for (ShoppingCartItem item : cart.getItems()) {
                lineItemDao.create(connection, customerOrderId,
                        item.getBookId(), item.getQuantity());
            }

            connection.commit();
            return customerOrderId;
        } catch (Exception e) {
            try {
                connection.rollback();
            } catch (SQLException e1) {
                throw new BookstoreDbException("Failed to roll back transaction", e1);
            }
            return 0;
        }
    }

    private int generateConfirmationNumber() {
        return ThreadLocalRandom.current ().nextInt( 999999999 ) ;
    }


	private void validateCustomer(CustomerForm customerForm) {

    	String name = customerForm.getName();
        String address = customerForm.getAddress();
        String phone = customerForm.getPhone();
        String email = customerForm.getEmail();
        String ccNumber = customerForm.getCcNumber();
        String ccExpiryMonth = customerForm.getCcExpiryMonth();
        String ccExpiryYear = customerForm.getCcExpiryYear();



		if (name == null || name.equals("") || name.length() > 45) {
			throw new ApiException.InvalidParameter("Invalid name field");
		}

		// TODO: Validation checks for address, phone, email, ccNumber

        if (address == null || address.equals("") || address.length() > 45) {
            throw new ApiException.InvalidParameter("Invalid address field");
        }

        if (phone == null) {
            throw new ApiException.InvalidParameter("Invalid phone field");
        }
        String cleanedPhone = phone.replaceAll("[\\s\\-()]", "");
        if (!cleanedPhone.matches("\\d{10}")) {
            throw new ApiException.InvalidParameter("Invalid phone field");
        }

        if (email == null
                || email.contains(" ")
                || !email.contains("@")
                || email.endsWith(".")) {
            throw new ApiException.InvalidParameter("Invalid email field");
        }


        if (expiryDateIsInvalid(customerForm.getCcExpiryMonth(), customerForm.getCcExpiryYear())) {
			throw new ApiException.InvalidParameter("Invalid expiry date");
		}

        if (ccNumber == null) {
            throw new ApiException.InvalidParameter("Invalid credit card number");
        }
        String cleanedCc = ccNumber.replaceAll("[\\s\\-]", "");
        if (cleanedCc.length() < 14 || cleanedCc.length() > 16) {
            throw new ApiException.InvalidParameter("Invalid credit card number");
        }

	}

	private boolean expiryDateIsInvalid(String ccExpiryMonth, String ccExpiryYear) {

		// TODO: return true when the provided month/year is before the current month/yeaR
        try {
            int month = Integer.parseInt(ccExpiryMonth);
            int year = Integer.parseInt(ccExpiryYear);
            YearMonth exp = YearMonth.of(year, month);
            YearMonth now = YearMonth.now();
            return exp.isBefore(now);
        } catch (NumberFormatException | DateTimeException e) {
            return true;
        }
		// HINT: Use Integer.parseInt and the YearMonth class
//		return false;

	}

	private void validateCart(ShoppingCart cart) {

		if (cart.getItems().size() <= 0) {
			throw new ApiException.InvalidParameter("Cart is empty.");
		}

		cart.getItems().forEach(item-> {
			if (item.getQuantity() < 0 || item.getQuantity() > 99) {
				throw new ApiException.InvalidParameter("Invalid quantity");
			}
			Book databaseBook = bookDao.findByBookId(item.getBookId());
			// TODO: complete the required validations
            if (databaseBook == null) {
                throw new ApiException.InvalidParameter("Book does not exist: " + item.getBookId());
            }

            int clientPrice = item.getBookForm().getPrice();
            if (clientPrice != databaseBook.price()) {
                throw new ApiException.InvalidParameter("Price mismatch for book " + item.getBookId());
            }

            if (item.getBookForm().getCategoryId() != databaseBook.categoryId()) {
                throw new ApiException.InvalidParameter("Category mismatch for book " + item.getBookId());
            }

		});
	}

}
