CREATE DATABASE PrisonDBs


CREATE TABLE Prisoners (
    PrisonerID INT PRIMARY KEY IDENTITY(1,1),
    FullName VARCHAR(100) NOT NULL,
    Gender VARCHAR(100),
    DateOfBirth DATE,
    Crime VARCHAR(200),
    SentenceYears INT
);


CREATE TABLE Cells (
    CellID INT PRIMARY KEY IDENTITY(1,1),
    CellNumber VARCHAR(20) NOT NULL,
    Capacity INT,
    BlockName VARCHAR(100)
);

CREATE TABLE Guards (
    GuardID INT PRIMARY KEY IDENTITY(1,1),
    FullName VARCHAR(100) NOT NULL,
    Phone VARCHAR(20),
    ShiftTime VARCHAR(50)
);

CREATE TABLE Assignments (
    AssignmentID INT PRIMARY KEY IDENTITY(1,1),
    PrisonerID INT NOT NULL,
    CellID INT NOT NULL,
    GuardID INT NOT NULL,
    AssignedDate DATE,

    CONSTRAINT FK_Assignment_Prisoner
        FOREIGN KEY (PrisonerID)
        REFERENCES Prisoners(PrisonerID),

    CONSTRAINT FK_Assignment_Cell
        FOREIGN KEY (CellID)
        REFERENCES Cells(CellID),

    CONSTRAINT FK_Assignment_Guard
        FOREIGN KEY (GuardID)
        REFERENCES Guards(GuardID)
);

CREATE TABLE Visits (
    VisitID INT PRIMARY KEY IDENTITY(1,1),
    PrisonerID INT NOT NULL,
    VisitorName VARCHAR(100),
    VisitDate DATE,
    Relationship VARCHAR(50),

    CONSTRAINT FK_Visit_Prisoner
        FOREIGN KEY (PrisonerID)
        REFERENCES Prisoners(PrisonerID)
);

-- Display Data
SELECT * FROM Prisoners;
SELECT * FROM Cells;
SELECT * FROM Guards;
SELECT * FROM Assignments;
SELECT * FROM Visits;

-- Prisoners
INSERT INTO Prisoners
(FullName, Gender, DateOfBirth, Crime, SentenceYears)
VALUES
('Ahmed Ali', 'Male', '1995-05-10', 'Robbery', 5),
('Hassan Mohamed', 'Male', '1990-08-15', 'Fraud', 3),
('Asha Yusuf', 'Female', '1998-12-20', 'Theft', 2);

-- Cells
INSERT INTO Cells
(CellNumber, Capacity, BlockName)
VALUES
('A101', 4, 'Block A'),
('B201', 6, 'Block B'),
('C301', 2, 'Block C');

-- Guards
INSERT INTO Guards
(FullName, Phone, ShiftTime)
VALUES
('Abdi Noor', '0612345678', 'Morning'),
('Mohamed Ahmed', '0611122233', 'Evening'),
('Fatima Ali', '0619988776', 'Night');

-- Assignments
INSERT INTO Assignments
(PrisonerID, CellID, GuardID, AssignedDate)
VALUES
(1, 1, 1, '2026-06-01'),
(2, 2, 2, '2026-06-02'),
(3, 3, 3, '2026-06-03');

-- Visits
INSERT INTO Visits
(PrisonerID, VisitorName, VisitDate, Relationship)
VALUES
(1, 'Ali Ahmed', '2026-06-10', 'Father'),
(2, 'Hodan Hassan', '2026-06-11', 'Sister'),
(3, 'Yusuf Abdi', '2026-06-12', 'Brother');

-- Check Data
SELECT * FROM Prisoners;
SELECT * FROM Cells;
SELECT * FROM Guards;
SELECT * FROM Assignments;
SELECT * FROM Visits;


