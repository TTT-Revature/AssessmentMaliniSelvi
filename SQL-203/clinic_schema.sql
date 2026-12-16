CREATE DATABASE clinic_db;
USE clinic_db;

CREATE TABLE doctors(
         doctor_id INT PRIMARY KEY,
         name VARCHAR(30) NOT NULL,
         specialization VARCHAR(30) NOT NULL,
         consulation_fee INT);
         
CREATE TABLE patients(
         patient_id INT PRIMARY KEY,
         name VARCHAR(30) NOT NULL,
         dob DATE,
         phone VARCHAR(10) UNIQUE);
         
CREATE TABLE appointments(
         appt_id INT PRIMARY KEY,
         doctor_id INT REFERENCES doctors(doctor_id),
         patient_id INT REFERENCES patients(patient_id),
         appt_time DATETIME,
         status VARCHAR(30));
         
ALTER TABLE appointments
ADD UNIQUE (doctor_id,appt_time);

ALTER TABLE appointments
ADD CHECK(status IN ('COMPLETED','NO_SHOW','SCHEDULED'));

INSERT INTO doctors VALUES
(1, 'Dr. Ramesh', 'Cardiology', 800),
(2, 'Dr. Latha', 'Dermatology', 600),
(3, 'Dr. Imran', 'Orthopedics', 700),
(4, 'Dr. Uma', 'Pediatrics', 500);

INSERT INTO patients VALUES
(101, 'Selvam', '1968-04-12', 9840011111),
(102, 'Asha', '1990-09-30', 9840022222),
(103, 'Baby Kiran', '2022-02-14', 9840033333),
(104, 'Gopal', '1955-12-01', 9840044444),
(105, 'Reena', '1985-07-21', 9840055555);

INSERT INTO appointments VALUES
(1, 1, 101, '2026-12-01 10:00:00', 'COMPLETED'),
(2, 1, 104, '2026-12-01 10:30:00', 'COMPLETED'),
(3, 2, 102, '2026-12-02 11:00:00', 'NO_SHOW'),
(4, 4, 103, '2026-12-02 09:30:00', 'COMPLETED'),
(5, 1, 101, '2026-12-10 10:00:00', 'COMPLETED'),
(6, 3, 104, '2026-12-11 16:00:00', 'NO_SHOW'),
(7, 2, 105, '2026-12-12 12:00:00', 'COMPLETED'),
(8, 1, 105, '2026-12-18 10:00:00', 'SCHEDULED'),
(9, 3, 102, '2026-12-19 15:00:00', 'SCHEDULED');

