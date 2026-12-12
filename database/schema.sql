CREATE DATABASE IF NOT EXISTS softoutlet_hr CHARACTER
SET
    utf8mb4 COLLATE utf8mb4_unicode_ci;

USE softoutlet_hr;

CREATE TABLE
    IF NOT EXISTS employees (
        id BIGINT NOT NULL AUTO_INCREMENT,
        first_name VARCHAR(80) NOT NULL,
        last_name VARCHAR(80) NOT NULL,
        email VARCHAR(160) NOT NULL,
        role VARCHAR(100) NOT NULL,
        department VARCHAR(80) NOT NULL,
        location VARCHAR(100) NOT NULL,
        status ENUM ('AKTIV', 'INAKTIV', 'URLAUB') NOT NULL DEFAULT 'AKTIV',
        hire_date DATE NOT NULL,
        phone VARCHAR(30),
        PRIMARY KEY (id),
        UNIQUE KEY uk_employee_email (email),
        INDEX idx_employee_department (department),
        INDEX idx_employee_location (location),
        INDEX idx_employee_status (status)
    );

INSERT IGNORE INTO employees (
    first_name,
    last_name,
    email,
    role,
    department,
    location,
    status,
    hire_date
)
VALUES
    (
        'Ali',
        'Ahmed',
        'ali@softoutlet.de',
        'Developer',
        'IT',
        'Stuttgart',
        'AKTIV',
        '2023-04-10'
    ),
    (
        'Jemmy',
        'Bline',
        'jemmy@softoutlet.de',
        'Geschäftsführer',
        'Management',
        'Stuttgart',
        'AKTIV',
        '2021-01-15'
    ),
    (
        'Max',
        'Schmidt',
        'max@softoutlet.de',
        'HR Manager',
        'HR',
        'Berlin',
        'AKTIV',
        '2022-08-01'
    ),
    (
        'Sara',
        'Müller',
        'sara@softoutlet.de',
        'Designerin',
        'Marketing',
        'München',
        'URLAUB',
        '2024-02-12'
    ),
    (
        'Sawera',
        'Nabi',
        'sawera@softoutlet.de',
        'Managerin',
        'Management',
        'Donaueschingen',
        'AKTIV',
        '2020-06-01'
    );