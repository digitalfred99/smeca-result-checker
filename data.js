// Student data with exam results
const students = [
    {
        "Index Number": "GSR/26/001",
        "Candidate Name": "Godfred Amoah",
        "School": "St. Paul's Academy",
        "Form": "Three",
        "Score": 30,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/002",
        "Candidate Name": "Micheal Arthur",
        "School": "Odoben Roman Catholic JHS",
        "Form": "Three",
        "Score": 17,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/003",
        "Candidate Name": "Saviella Assiamah",
        "School": "Odoben Presby Girls",
        "Form": "Three",
        "Score": 29,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/004",
        "Candidate Name": "Akyene Bonsu",
        "School": "St. Paul's Academy",
        "Form": "Three",
        "Score": 27,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/005",
        "Candidate Name": "Ivy Ghansah Nkrumah",
        "School": "Odoben Roman Catholic JHS",
        "Form": "Three",
        "Score": 25,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/007",
        "Candidate Name": "Josua Esebi Essoun",
        "School": "Odoben Presby Boys",
        "Form": "Two",
        "Score": 15,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/009",
        "Candidate Name": "Keneth Manyo",
        "School": "Odoben Methodist JHS",
        "Form": "Three",
        "Score": 23,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/010",
        "Candidate Name": "Elkana Amoakoh",
        "School": "Odoben Presby Boys",
        "Form": "Three",
        "Score": 33,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/011",
        "Candidate Name": "Effah Esther",
        "School": "St. Paul's Academy",
        "Form": "Two",
        "Score": 20,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/012",
        "Candidate Name": "Catherine Essel Koomson",
        "School": "Odoben Roman Catholic JHS",
        "Form": "Two",
        "Score": 9,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/014",
        "Candidate Name": "Mildred Yeboah",
        "School": "Odoben Presby Girls",
        "Form": "Three",
        "Score": 21,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/016",
        "Candidate Name": "Samuel Kumi",
        "School": "Odoben Presby Boys",
        "Form": "Three",
        "Score": 31,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/017",
        "Candidate Name": "Theophilous Agyir",
        "School": "Odoben Methodist JHS",
        "Form": "Three",
        "Score": 29,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/019",
        "Candidate Name": "Patrick Amoakoh",
        "School": "Odoben Roman Catholic JHS",
        "Form": "Three",
        "Score": 22,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/022",
        "Candidate Name": "Emmanuella Quansah",
        "School": "St. Paul's Academy",
        "Form": "Three",
        "Score": 25,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/023",
        "Candidate Name": "Gabrilla Baffoe Saah",
        "School": "Odoben Roman Catholic JHS",
        "Form": "Two",
        "Score": 21,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/025",
        "Candidate Name": "Felix Asare",
        "School": "Odoben Presby Boys",
        "Form": "Two",
        "Score": 25,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/026",
        "Candidate Name": "Spendilove Amossah Essel",
        "School": "Odoben Presby Girls",
        "Form": "Three",
        "Score": 24,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/027",
        "Candidate Name": "Prince Atta-Mensah",
        "School": "Odoben Presby Boys",
        "Form": "Three",
        "Score": 38,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/028",
        "Candidate Name": "Clifford Otoo",
        "School": "Odoben Methodist JHS",
        "Form": "Three",
        "Score": 28,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/029",
        "Candidate Name": "Emmanuella Asante",
        "School": "St. Paul's Academy",
        "Form": "Three",
        "Score": 30,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/033",
        "Candidate Name": "Vincentia Yeboah",
        "School": "Odoben Presby Girls",
        "Form": "Two",
        "Score": 23,
        "Result": "FAIL"
    },
    {
        "Index Number": "GSR/26/035",
        "Candidate Name": "Elizabeth Abolo",
        "School": "Odoben Presby Girls",
        "Form": "Three",
        "Score": 28,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/037",
        "Candidate Name": "Desmond Aidoo",
        "School": "Odoben Methodist JHS",
        "Form": "Three",
        "Score": 25,
        "Result": "PASS"
    },
    {
        "Index Number": "GSR/26/039",
        "Candidate Name": "Clara Donkor",
        "School": "Odoben Methodist JHS",
        "Form": "Three",
        "Score": 31,
        "Result": "PASS"
    }
];

// School PINs for authentication
const schoolPins = {
    "St. Paul's Academy": "SPA2026",
    "Odoben Roman Catholic JHS": "ORC2026",
    "Odoben Presby Girls": "OPG2026",
    "Odoben Presby Boys": "OPB2026",
    "Odoben Methodist JHS": "OMJ2026"
};

// Average score (from the Excel file)
const averageScore = 25;