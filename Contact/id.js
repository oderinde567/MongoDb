db.contactlist.find({ _id: ObjectId("PASTE_ID_HERE") })
db.contactlist.find({ age: { $gt: 18 } })
db.contactlist.find({
  age: { $gt: 18 },
  firstName: { $regex: "ah", $options: "i" }
})
db.contactlist.find({
  age: { $gt: 18 },
  firstName: { $regex: "ah", $options: "i" }
})
db.contactlist.updateOne(
  { lastName: "Kefi" },
  { $set: { firstName: "Anis" } }
)
db.contactlist.deleteMany({ age: { $lt: 5 } })
db.contactlist.find()
