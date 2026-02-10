CREATE TABLE activities (
  id SERIAL PRIMARY KEY,
  activity_name VARCHAR(100),
  category VARCHAR(20),
  duration INTEGER,
  date DATE
);
