-- Duplicate fails

INSERT INTO appointments VALUES
(10,2,101,'2026-12-12 12:00:00','SCHEDULED');

-- completed appointment and revenue

SELECT d.doctor_id
      ,d.name
      ,COUNT(a.appt_id)
      ,COUNT(a.appt_id)*d.consulation_fee AS revenue
FROM doctors d LEFT JOIN appointments a ON d.doctor_id = a.doctor_id AND a.status = 'COMPLETED'
GROUP BY d.doctor_id,d.name;

-- patients who had atleast one NO_SHOW

SELECT p.patient_id
      ,p.name
      ,TIMESTAMPDIFF(YEAR, p.dob, CURDATE()) AS age
FROM patients p INNER JOIN appointments a ON p.patient_id = a.patient_id
WHERE a.status = 'NO_SHOW';

-- next appointment

SELECT
    p.patient_id
   ,p.name
   ,(SELECT MIN(a.appt_time)
          FROM appointments a
           WHERE a.patient_id = p.patient_id AND a.status = 'SCHEDULED' AND a.appt_time > '2026-12-16'
    ) AS next_appointment
FROM patients p;

-- Indexes

EXPLAIN
SELECT *
FROM appointments
WHERE patient_id = 101;

EXPLAIN
SELECT *
FROM appointments
WHERE doctor_id = 1
AND appt_time BETWEEN '2026-12-18 00:00:00'
                  AND '2026-12-20 23:59:59';
                  
CREATE INDEX idx_patient
ON appointments(patient_id);

CREATE INDEX idx_appt_date
ON appointments(doctor_id, appt_time);

EXPLAIN
SELECT *
FROM appointments
WHERE patient_id = 101;

EXPLAIN
SELECT *
FROM appointments
WHERE doctor_id = 1
AND appt_time BETWEEN '2026-12-18 00:00:00'
                  AND '2026-12-20 23:59:59';