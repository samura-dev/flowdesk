/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1544569960")

  // add field
  collection.fields.addAt(1, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text999008199",
    "max": 0,
    "min": 0,
    "name": "text",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(2, new Field({
    "hidden": false,
    "id": "select2929181464",
    "maxSelect": 1,
    "name": "targetType",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "project",
      "task"
    ]
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text962958965",
    "max": 0,
    "min": 0,
    "name": "targetId",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text868313588",
    "max": 0,
    "min": 0,
    "name": "dateTime",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1544569960")

  // remove field
  collection.fields.removeById("text999008199")

  // remove field
  collection.fields.removeById("select2929181464")

  // remove field
  collection.fields.removeById("text962958965")

  // remove field
  collection.fields.removeById("text868313588")

  return app.save(collection)
})
