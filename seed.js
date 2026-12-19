// Starter data: loaded once by a manager from the empty planner.
export const SEED = {
 "config": {
  "year": 2027,
  "types": [
   {
    "code": "RR",
    "label": "Annual Leave",
    "color": "#FF6D01",
    "counts": true,
    "def": 30
   },
   {
    "code": "PH",
    "label": "Public Holiday (PH)",
    "color": "#E59A0B",
    "counts": true,
    "def": 11
   },
   {
    "code": "DIL",
    "label": "Day in Lieu (DIL)",
    "color": "#C026D3",
    "counts": true,
    "def": 0
   }
  ]
 },
 "staff": [
  {
   "id": "areef-mohamed",
   "name": "Areef Mohamed",
   "empId": "PA0056",
   "position": "Airport Operations Manager",
   "order": 1,
   "ent": {},
   "nick": "Areef",
   "birthday": "07-20"
  },
  {
   "id": "alim-ali-rasheed",
   "name": "Mohamed Alim Ali Rasheed",
   "empId": "PA0152",
   "position": "Airport Assistant Manager",
   "order": 2,
   "ent": {},
   "nick": "Alim",
   "birthday": "01-08"
  },
  {
   "id": "afrah-areef",
   "name": "Afrah Areef",
   "empId": "PA0272",
   "position": "Airport Executive",
   "order": 3,
   "ent": {},
   "nick": "Afrah",
   "birthday": "05-25"
  },
  {
   "id": "hunain-hussain",
   "name": "Hunain Hussain",
   "empId": "PA0445",
   "position": "Airport Executive",
   "order": 4,
   "ent": {},
   "nick": "Hunain",
   "birthday": "04-09"
  },
  {
   "id": "naaim-nazim",
   "name": "Mohamed Naaim Nazim",
   "empId": "PA0523",
   "position": "Airport Executive",
   "order": 5,
   "ent": {},
   "nick": "Naaim",
   "birthday": "10-04"
  },
  {
   "id": "akram-ilyas",
   "name": "Ibrahim Akram Ilyas",
   "empId": "PA0528",
   "position": "Airport Executive",
   "order": 6,
   "ent": {},
   "nick": "Akram",
   "birthday": "10-22"
  },
  {
   "id": "lassan-latheef",
   "name": "Lassan Latheef",
   "empId": "PA0717",
   "position": "Airport Executive",
   "order": 7,
   "ent": {},
   "nick": "Lassan",
   "birthday": "09-09"
  },
  {
   "id": "niushau-khaleel",
   "name": "Niushau Khaleel",
   "empId": "PA0528",
   "position": "Airport Executive",
   "order": 8,
   "ent": {},
   "nick": "Niushau",
   "birthday": "08-24"
  },
  {
   "id": "abdullah-hamdhoon",
   "name": "Abdullah Hamdhoon",
   "empId": "PA0962",
   "position": "Airport Executive",
   "order": 9,
   "ent": {},
   "nick": "Hamdhoon",
   "birthday": "07-05",
   "adv": {
    "days": 10,
    "month": 4,
    "note": "Advance leave"
   }
  }
 ],
 "holidays": [
  {
   "id": "2027-02-08",
   "date": "2027-02-08",
   "name": "First day of Ramadan",
   "tentative": true,
   "kind": "mv"
  },
  {
   "id": "2027-03-09",
   "date": "2027-03-09",
   "name": "Eid-ul-Fithr",
   "tentative": true,
   "kind": "mv"
  },
  {
   "id": "2027-05-01",
   "date": "2027-05-01",
   "name": "Labour Day",
   "tentative": false,
   "kind": "mv"
  },
  {
   "id": "2027-05-16",
   "date": "2027-05-16",
   "name": "Hajj Day",
   "tentative": true,
   "kind": "mv"
  },
  {
   "id": "2027-05-17",
   "date": "2027-05-17",
   "name": "Eid-ul-Ad'haa",
   "tentative": true,
   "kind": "mv"
  },
  {
   "id": "2027-07-26",
   "date": "2027-07-26",
   "name": "Maldives Independence Day",
   "tentative": false,
   "kind": "mv"
  },
  {
   "id": "2027-08-03",
   "date": "2027-08-03",
   "name": "National Day",
   "tentative": true,
   "kind": "mv"
  },
  {
   "id": "2027-08-14",
   "date": "2027-08-14",
   "name": "Prophet Muhammad's Birthday",
   "tentative": true,
   "kind": "mv"
  },
  {
   "id": "2027-09-03",
   "date": "2027-09-03",
   "name": "The Day Maldives Embraced Islam",
   "tentative": true,
   "kind": "mv"
  },
  {
   "id": "2027-11-03",
   "date": "2027-11-03",
   "name": "Victory Day",
   "tentative": false,
   "kind": "mv"
  },
  {
   "id": "2027-11-11",
   "date": "2027-11-11",
   "name": "Republic Day",
   "tentative": false,
   "kind": "mv"
  },
  {
   "id": "intl-2027-01-01",
   "date": "2027-01-01",
   "name": "New Year's Day",
   "kind": "intl",
   "region": "Worldwide"
  },
  {
   "id": "intl-2027-01-07",
   "date": "2027-01-07",
   "name": "Orthodox Christmas",
   "kind": "intl",
   "region": "Russia & Eastern Europe"
  },
  {
   "id": "intl-2027-02-06",
   "date": "2027-02-06",
   "name": "Chinese New Year",
   "kind": "intl",
   "region": "China & East Asia"
  },
  {
   "id": "intl-2027-03-22",
   "date": "2027-03-22",
   "name": "Holi",
   "kind": "intl",
   "region": "India"
  },
  {
   "id": "intl-2027-03-26",
   "date": "2027-03-26",
   "name": "Good Friday",
   "kind": "intl",
   "region": "Christian"
  },
  {
   "id": "intl-2027-03-28",
   "date": "2027-03-28",
   "name": "Easter Sunday",
   "kind": "intl",
   "region": "Christian"
  },
  {
   "id": "intl-2027-03-29",
   "date": "2027-03-29",
   "name": "Easter Monday",
   "kind": "intl",
   "region": "Europe"
  },
  {
   "id": "intl-2027-09-15",
   "date": "2027-09-15",
   "name": "Mid-Autumn Festival",
   "kind": "intl",
   "region": "China & East Asia"
  },
  {
   "id": "intl-2027-10-01",
   "date": "2027-10-01",
   "name": "China National Day (Golden Week)",
   "kind": "intl",
   "region": "China"
  },
  {
   "id": "intl-2027-10-29",
   "date": "2027-10-29",
   "name": "Diwali",
   "kind": "intl",
   "region": "India"
  },
  {
   "id": "intl-2027-12-24",
   "date": "2027-12-24",
   "name": "Christmas Eve",
   "kind": "intl",
   "region": "Christian"
  },
  {
   "id": "intl-2027-12-25",
   "date": "2027-12-25",
   "name": "Christmas Day",
   "kind": "intl",
   "region": "Christian"
  },
  {
   "id": "intl-2027-12-26",
   "date": "2027-12-26",
   "name": "Boxing Day",
   "kind": "intl",
   "region": "UK & Commonwealth"
  },
  {
   "id": "intl-2027-12-31",
   "date": "2027-12-31",
   "name": "New Year's Eve",
   "kind": "intl",
   "region": "Worldwide"
  }
 ]
};

// 2027 plan from the team's Google Sheet "Vacation Calendar 2027" (CALENDAR + Q1–Q4 tabs).
export const SHEET = {
 "leaves": [
  {
   "id": "sheet-01",
   "staff": "niushau-khaleel",
   "type": "RR",
   "start": "2027-01-27",
   "end": "2027-02-11",
   "off": [
    "2027-01-29",
    "2027-02-05"
   ],
   "note": "Priority days"
  },
  {
   "id": "sheet-02",
   "staff": "naaim-nazim",
   "type": "RR",
   "start": "2027-02-13",
   "end": "2027-03-06",
   "off": [
    "2027-02-19",
    "2027-02-26",
    "2027-03-05"
   ],
   "note": ""
  },
  {
   "id": "sheet-03",
   "staff": "alim-ali-rasheed",
   "type": "RR",
   "start": "2027-02-22",
   "end": "2027-03-16",
   "off": [
    "2027-02-26",
    "2027-03-05",
    "2027-03-12"
   ],
   "note": ""
  },
  {
   "id": "sheet-04",
   "staff": "lassan-latheef",
   "type": "RR",
   "start": "2027-03-14",
   "end": "2027-03-23",
   "off": [
    "2027-03-19"
   ],
   "note": ""
  },
  {
   "id": "sheet-05",
   "staff": "abdullah-hamdhoon",
   "type": "RR",
   "start": "2027-04-01",
   "end": "2027-04-08",
   "off": [
    "2027-04-02"
   ],
   "note": ""
  },
  {
   "id": "sheet-06",
   "staff": "naaim-nazim",
   "type": "RR",
   "start": "2027-05-01",
   "end": "2027-05-12",
   "off": [
    "2027-05-07"
   ],
   "note": ""
  },
  {
   "id": "sheet-07",
   "staff": "hunain-hussain",
   "type": "RR",
   "start": "2027-05-20",
   "end": "2027-06-01",
   "off": [
    "2027-05-21",
    "2027-05-28"
   ],
   "note": ""
  },
  {
   "id": "sheet-08",
   "staff": "akram-ilyas",
   "type": "RR",
   "start": "2027-06-01",
   "end": "2027-06-18",
   "off": [
    "2027-06-04",
    "2027-06-11",
    "2027-06-18"
   ],
   "note": ""
  },
  {
   "id": "sheet-09",
   "staff": "afrah-areef",
   "type": "RR",
   "start": "2027-06-20",
   "end": "2027-07-05",
   "off": [
    "2027-06-25",
    "2027-07-02"
   ],
   "note": ""
  },
  {
   "id": "sheet-10",
   "staff": "abdullah-hamdhoon",
   "type": "RR",
   "start": "2027-07-12",
   "end": "2027-07-26",
   "off": [
    "2027-07-16",
    "2027-07-23"
   ],
   "note": "Plus 5 days casual leave (CL x5)"
  },
  {
   "id": "sheet-16",
   "staff": "niushau-khaleel",
   "type": "RR",
   "start": "2027-08-03",
   "end": "2027-08-21",
   "off": [
    "2027-08-06",
    "2027-08-13",
    "2027-08-20"
   ],
   "note": ""
  },
  {
   "id": "sheet-11",
   "staff": "lassan-latheef",
   "type": "RR",
   "start": "2027-08-22",
   "end": "2027-09-14",
   "off": [
    "2027-08-27",
    "2027-09-03",
    "2027-09-10"
   ],
   "note": ""
  },
  {
   "id": "sheet-12",
   "staff": "hunain-hussain",
   "type": "RR",
   "start": "2027-09-15",
   "end": "2027-10-06",
   "off": [
    "2027-09-17",
    "2027-09-24",
    "2027-10-01"
   ],
   "note": ""
  },
  {
   "id": "sheet-13",
   "staff": "alim-ali-rasheed",
   "type": "RR",
   "start": "2027-10-02",
   "end": "2027-10-12",
   "off": [
    "2027-10-08"
   ],
   "note": ""
  },
  {
   "id": "sheet-14",
   "staff": "afrah-areef",
   "type": "RR",
   "start": "2027-10-13",
   "end": "2027-10-31",
   "off": [
    "2027-10-15",
    "2027-10-22",
    "2027-10-29"
   ],
   "note": ""
  },
  {
   "id": "sheet-15",
   "staff": "akram-ilyas",
   "type": "RR",
   "start": "2027-11-01",
   "end": "2027-11-17",
   "off": [
    "2027-11-05",
    "2027-11-12"
   ],
   "note": ""
  }
 ],
 "people": {
  "areef-mohamed": {
   "nick": "Areef",
   "birthday": "07-20"
  },
  "alim-ali-rasheed": {
   "nick": "Alim",
   "birthday": "01-08"
  },
  "afrah-areef": {
   "nick": "Afrah",
   "birthday": "05-25"
  },
  "hunain-hussain": {
   "nick": "Hunain",
   "birthday": "04-09"
  },
  "naaim-nazim": {
   "nick": "Naaim",
   "birthday": "10-04"
  },
  "akram-ilyas": {
   "nick": "Akram",
   "birthday": "10-22"
  },
  "lassan-latheef": {
   "nick": "Lassan",
   "birthday": "09-09"
  },
  "niushau-khaleel": {
   "nick": "Niushau",
   "birthday": "08-24"
  },
  "abdullah-hamdhoon": {
   "nick": "Hamdhoon",
   "birthday": "07-05",
   "adv": {
    "days": 10,
    "month": 4,
    "note": "Advance leave"
   }
  }
 },
 "notes": {
  "3": "Q1 Outing last week",
  "5": "Q2 Outing second week",
  "7": "Q3 Outing second week",
  "11": "Quarterly outing 04th week"
 },
 "removeHolidays": [
  "2027-03-10",
  "2027-08-04",
  "2027-08-15"
 ]
};
