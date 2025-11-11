describe("Home Page Albums", () => {
  it("intercepts and mocks album request", () => {
    // 1️⃣ Zachytenie requestu
    cy.intercept("GET", "/api/albums", {
      statusCode: 200,
      body:
        [{
          id: 1,
          name: "KrankenMaus",
          release_date: 9760026241616,
          author_name: "Jean Knight",
          author_id: 1
        }]
    }).as("getAlbums");

    // 2️⃣ Návšteva stránky
    cy.visit("/");

    // 3️⃣ Počkaj, kým sa API zavolá
    cy.wait("@getAlbums");

    // 4️⃣ Over, že UI zobrazilo výsledok
    cy.contains("KrankenMaus").should("be.visible");
  });

  it("intercepts and mocks album error", () => {
    // 1️⃣ Zachytenie requestu
    cy.intercept("GET", "/api/albums", {
      statusCode: 500
    }).as("getAlbumsError");

    // 2️⃣ Návšteva stránky
    cy.visit("/");

    // 3️⃣ Počkaj, kým sa API zavolá
    cy.wait("@getAlbumsError");

    // 4️⃣ Over, že UI zobrazilo výsledok
    cy.contains("Request failed with status code 500").should("be.visible");
  });

  it("intercepts and mocks search", () => {
    // 1️⃣ Zachytenie requestu
    cy.intercept("GET", "/api/search/a", {
      statusCode: 200,
      body:{
      songs:
        [{
          "id": 17,
          "name": "What's Going On?",
          "album_name": "The River",
          "author_name": "Jean Knight"
        }],
      albums: [
        {
            "id": 27,
            "name": "Thank Me Later",
            "release_date": 1753657414854,
            "author_name": "The Eurythmics",
            "author_id": 4
        }],
      authors: [
        {
            "id": 8,
            "name": "BROCKHAMPTON",
            "bio": null
        }]
    }}).as("getSearch");

    // 2️⃣ Návšteva stránky
    cy.visit("/search?q=a");

    // 3️⃣ Počkaj, kým sa API zavolá
    cy.wait("@getSearch");

    // 4️⃣ Over, že UI zobrazilo výsledok
    cy.contains("BROCKHAMPTON").should("be.visible");
  });

  it("intercepts and mocks albums after loading", () => {
    // 1️⃣ Zachytenie requestu
    cy.intercept("GET", "/api/albums", {
      statusCode: 200,
      body:
        [{
          id: 1,
          name: "KrankenMaus",
          release_date: 9760026241616,
          author_name: "Jean Knight",
          author_id: 1
        }]
    }).as("getAlbums");

    // 2️⃣ Návšteva stránky
    cy.visit("/");

    cy.contains("Loading...").should("be.visible");

    // 3️⃣ Počkaj, kým sa API zavolá
    cy.wait("@getAlbums");

    // 4️⃣ Over, že UI zobrazilo výsledok
    cy.contains("Loading...").should("not.exist");
  });
});