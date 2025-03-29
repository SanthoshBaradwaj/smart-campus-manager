-- SQL/advanced.sql
-- Example Trigger to log attendance changes

CREATE TABLE IF NOT EXISTS attendance_log (
  log_id SERIAL PRIMARY KEY,
  attendance_id INT,
  action VARCHAR(20),
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE OR REPLACE FUNCTION log_attendance_changes() RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    INSERT INTO attendance_log(attendance_id, action) VALUES (OLD.attendance_id, 'UPDATE');
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO attendance_log(attendance_id, action) VALUES (OLD.attendance_id, 'DELETE');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER attendance_trigger
AFTER UPDATE OR DELETE ON attendance
FOR EACH ROW EXECUTE PROCEDURE log_attendance_changes();

-- Stored Procedure to add attendance with validation

CREATE OR REPLACE FUNCTION add_attendance(p_student_id INT, p_course_id INT, p_status VARCHAR)
RETURNS VOID AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM enrollments WHERE student_id = p_student_id AND course_id = p_course_id) THEN
    RAISE EXCEPTION 'Student not enrolled in course';
  END IF;
  INSERT INTO attendance (student_id, course_id, status) VALUES (p_student_id, p_course_id, p_status);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION add_attendance(p_student_id INT, p_course_id INT, p_status VARCHAR)
RETURNS VOID AS $$
BEGIN
  -- Check if the student is enrolled in the course
  IF NOT EXISTS (
    SELECT 1 FROM enrollments 
    WHERE student_id = p_student_id AND course_id = p_course_id
  ) THEN
    RAISE EXCEPTION 'Student not enrolled in course';
  END IF;

  -- Check if attendance is already marked today for the student and course
  IF EXISTS (
    SELECT 1 FROM attendance 
    WHERE student_id = p_student_id 
      AND course_id = p_course_id 
      AND attendance_date = CURRENT_DATE
  ) THEN
    RAISE EXCEPTION 'Attendance already marked';
  END IF;

  -- If all checks pass, insert the attendance record
  INSERT INTO attendance (student_id, course_id, status)
  VALUES (p_student_id, p_course_id, p_status);
END;
$$ LANGUAGE plpgsql;
