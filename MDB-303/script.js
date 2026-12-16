db.createCollection("patients", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "age", "blood_group", "visits"],
            properties: {
                name: {
                    bsonType: "string",
                    description: "Name must be a string"
                },
                age: {
                    bsonType: "int",
                    minimum: 0,
                    maximum: 120,
                    description: "Age must be an integer between 0 and 120"
                },
                blood_group: {
                    bsonType: "string",
                    enum: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
                },
                visits: {
                    bsonType: "array",
                    description: "Visits must be an array"
                }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
})

{ ok: 1 }

db.patients.insertOne({
    _id: "P105",
    name: "Arun",
    age: 150,
    blood_group: "X",
    visits: []
})
MongoServerError: Document failed validation


db.createCollection("doctors")
{ ok: 1 }

db.doctors.insertMany([ 

 {"_id": "D1", "name": "Dr. Ramesh", "specialization": "Cardiology", "fee": 800}, 

 {"_id": "D2", "name": "Dr. Latha",  "specialization": "Dermatology", "fee": 600}, 

 {"_id": "D3", "name": "Dr. Uma",    "specialization": "Pediatrics", "fee": 500} 

] )
{
  acknowledged: true,
  insertedIds: {
    '0': 'D1',
    '1': 'D2',
    '2': 'D3'
  }
}

db.patients.insertMany([ 

 {"_id": "P101", "name": "Selvam", "age": 58, "blood_group": "B+", "allergies": ["penicillin"], 

  "visits": [ 

        {"visit_id": "V1", "doctor_id": "D1", "date": ISODate("2026-10-05"), 

               "diagnosis": "Hypertension", "bill": 1800, "paid": true}, 

        {"visit_id": "V2", "doctor_id": "D1", "date": ISODate("2026-12-01"), 

               "diagnosis": "Follow-up", "bill": 800, "paid": false}]}, 

 {"_id": "P102", "name": "Asha", "age": 36, "blood_group": "O+", "allergies": [], 

  "visits": [ 

        {"visit_id": "V1", "doctor_id": "D2", "date": ISODate("2026-11-12"), 

               "diagnosis": "Eczema", "bill": 1250, "paid": true}]}, 

 {"_id": "P103", "name": "Kiran", "age": 4, "blood_group": "A+", "allergies": ["peanuts", "dust"], 

  "visits": [ 

        {"visit_id": "V1", "doctor_id": "D3", "date": ISODate("2026-11-20"), 

              "diagnosis": "Fever", "bill": 500, "paid": true}, 

        {"visit_id": "V2", "doctor_id": "D3", "date": ISODate("2026-12-10"), 

              "diagnosis": "Vaccination", "bill": 900, "paid": false}]}, 

 {"_id": "P104", "name": "Gopal", "age": 71, "blood_group": "AB-", "allergies": ["sulfa"], 
  "visits": []} 

])

{
  acknowledged: true,
  insertedIds: {
    '0': 'P101',
    '1': 'P102',
    '2': 'P103',
    '3': 'P104'
  }
}

db.patients.find({allergies: {$exists:true,$ne:[]}})
{
  _id: 'P101',
  name: 'Selvam',
  age: 58,
  blood_group: 'B+',
  allergies: [
    'penicillin'
  ],
  visits: [
    {
      visit_id: 'V1',
      doctor_id: 'D1',
      date: ISODate('2026-10-05T00:00:00.000Z'),
      diagnosis: 'Hypertension',
      bill: 1800,
      paid: true
    },
    {
      visit_id: 'V2',
      doctor_id: 'D1',
      date: ISODate('2026-12-01T00:00:00.000Z'),
      diagnosis: 'Follow-up',
      bill: 800,
      paid: false
    }
  ]
}
{
  _id: 'P103',
  name: 'Kiran',
  age: 4,
  blood_group: 'A+',
  allergies: [
    'peanuts',
    'dust'
  ],
  visits: [
    {
      visit_id: 'V1',
      doctor_id: 'D3',
      date: ISODate('2026-11-20T00:00:00.000Z'),
      diagnosis: 'Fever',
      bill: 500,
      paid: true
    },
    {
      visit_id: 'V2',
      doctor_id: 'D3',
      date: ISODate('2026-12-10T00:00:00.000Z'),
      diagnosis: 'Vaccination',
      bill: 900,
      paid: false
    }
  ]
}
{
  _id: 'P104',
  name: 'Gopal',
  age: 71,
  blood_group: 'AB-',
  allergies: [
    'sulfa'
  ],
  visits: []
}

db.patients.find({
  age:{$gte:60}
})
{
  _id: 'P104',
  name: 'Gopal',
  age: 71,
  blood_group: 'AB-',
  allergies: [
    'sulfa'
  ],
  visits: []
}

db.patients.find({
  "visits.paid":false
})
{
  _id: 'P101',
  name: 'Selvam',
  age: 58,
  blood_group: 'B+',
  allergies: [
    'penicillin'
  ],
  visits: [
    {
      visit_id: 'V1',
      doctor_id: 'D1',
      date: ISODate('2026-10-05T00:00:00.000Z'),
      diagnosis: 'Hypertension',
      bill: 1800,
      paid: true
    },
    {
      visit_id: 'V2',
      doctor_id: 'D1',
      date: ISODate('2026-12-01T00:00:00.000Z'),
      diagnosis: 'Follow-up',
      bill: 800,
      paid: false
    }
  ]
}
{
  _id: 'P103',
  name: 'Kiran',
  age: 4,
  blood_group: 'A+',
  allergies: [
    'peanuts',
    'dust'
  ],
  visits: [
    {
      visit_id: 'V1',
      doctor_id: 'D3',
      date: ISODate('2026-11-20T00:00:00.000Z'),
      diagnosis: 'Fever',
      bill: 500,
      paid: true
    },
    {
      visit_id: 'V2',
      doctor_id: 'D3',
      date: ISODate('2026-12-10T00:00:00.000Z'),
      diagnosis: 'Vaccination',
      bill: 900,
      paid: false
    }
  ]
}

db.patients.updateOne({_id:'P103'},{$set:
{"visits.$[visits].bill":600,
 "visits.$[visits].paid":true}
},
{arrayFilters:[
  {"visits.visit_id":'V2'}
]})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}

db.patients.aggregate([
  {
  $unwind:{
    path:"$visits",
    preserveNullAndEmptyArrays:true
  }
  },
  {$group:{
    _id:"$id",
    patient_name:{first:"$name"},
    last_visit:{$max:"$visits.date"},
    total_visit:{$sum:
                   {$cond:[
                       {$ifNull:["$visits.visit_id",false]}
                          ,1,0]
                   }
                }
  }
  },
  {$sort:
       {_id:1}
  }])

MongoServerError[Location40234]: The field 'patient_name' must be an accumulator object

