/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const sd_collectionIds = [
    "pbc_275359413", // sd_clients
    "pbc_2967527434", // sd_projects
    "pbc_333992285", // sd_tasks
    "pbc_1544569960", // sd_reminders
  ];

  sd_collectionIds.forEach((sd_collectionId) => {
    const sd_collection = app.findCollectionByNameOrId(sd_collectionId);
    unmarshal(
      {
        createRule: "",
        listRule: "",
        viewRule: "",
        updateRule: "",
        deleteRule: "",
      },
      sd_collection,
    );
    app.save(sd_collection);
  });
}, (app) => {
  const sd_collectionIds = [
    "pbc_275359413",
    "pbc_2967527434",
    "pbc_333992285",
    "pbc_1544569960",
  ];

  sd_collectionIds.forEach((sd_collectionId) => {
    const sd_collection = app.findCollectionByNameOrId(sd_collectionId);
    unmarshal(
      {
        createRule: null,
        listRule: null,
        viewRule: null,
        updateRule: null,
        deleteRule: null,
      },
      sd_collection,
    );
    app.save(sd_collection);
  });
})
