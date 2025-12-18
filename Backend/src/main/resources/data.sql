# DELETE FROM book;
# ALTER TABLE book AUTO_INCREMENT = 1001;
#
# DELETE FROM category;
# ALTER TABLE category AUTO_INCREMENT = 1001;
# INSERT INTO `category` (`name`) VALUES ('BestSeller');
# INSERT INTO `category` (`name`) VALUES ('Biography'),('History'),('Romance'),('Fantasy');
#
# INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Iliad', 'Homer', '', 699, 0, TRUE, FALSE, 1001);
# INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Brothers Karamazov', 'Fyodor Dostoyevski', '', 799, 0, TRUE, FALSE, 1001);
# INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Little Dorrit', 'Charles Dickens', '', 599, 0, TRUE, FALSE, 1001);

-- Biography (1001)
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES
('A Sheepdog Named Oscar', 'Dara Waldron', '', 22.95, 0, TRUE, FALSE, 1001),
('We Did OK, Kid', 'Anthony Hopkins', '', 35.00, 0, FALSE, TRUE, 1001),
('107 Days', 'Kamala Harris', '', 27.00, 0, TRUE, FALSE, 1001),
('Confronting Evil', 'Bill O''Reilly, Josh Hammer', '', 22.40, 0, FALSE, FALSE, 1001);

-- History (1002)
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES
('Dark Renaissance', 'Stephen Greenblatt', '', 31.99, 0, FALSE, FALSE, 1002),
('A Marriage at Sea', 'Sophie Elmhirst', '', 25.00, 0, FALSE, FALSE, 1002),
('Human History on Drugs', 'Sam Kelly', '', 16.50, 0, TRUE, TRUE, 1002),
('Behind the Badge', 'Johnny Joey Jones', '', 29.99, 0, TRUE, FALSE, 1002);

-- Romance (1003)
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES
('Can''t Get Enough', 'Kennedy Ryan', '', 14.99, 0, TRUE, FALSE, 1003),
('Releasing 10', 'Chloe Walsh', '', 11.99, 0, TRUE, FALSE, 1003),
('Accomplice to the Villain', 'Hannah Nicole Maehrer', '', 14.99, 0, FALSE, FALSE, 1003),
('Quicksilver', 'Callie Hart', '', 30.00, 0, FALSE, TRUE, 1003);

-- Fantasy (1004)
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES
('Brimstone', 'Callie Hart', '', 30.00, 0, TRUE, TRUE, 1004),
('Katabasis', 'R. F. Kuang', '', 32.00, 0, FALSE, FALSE, 1004),
('Iron Flame', 'Rebecca Yarros', '', 32.99, 0, TRUE, FALSE, 1004),
('Alchemised', 'SenLinYu', '', 32.00, 0, FALSE, FALSE, 1004);

INSERT INTO `book` (book_id, title, author, description, price, rating, is_public, is_featured, category_id) VALUES
                                                                                                                 (1017, 'The Secret of Secrets', 'Dan Brown', '', 26.60, 0, TRUE, FALSE, 1005),
                                                                                                                 (1018, 'The Let Them Theory', 'Robbins, Robbins', '', 24.99, 0, FALSE, FALSE, 1005),
                                                                                                                 (1019, 'Wild Card', 'Elsie Silver', '', 18.99, 0, TRUE, FALSE, 1005),
                                                                                                                 (1020, 'Fearful', 'Lauren Roberts', '', 12.74, 0, FALSE, FALSE, 1005),
                                                                                                                 (1021, 'Project Hail Mary', 'Andy Weir', '', 22.00, 0, FALSE, FALSE, 1005);