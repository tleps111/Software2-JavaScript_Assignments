'use strict';

const form = document.querySelector("form");
const results = document.querySelector("#results");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchTerm = document.querySelector("#query").value;

    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(searchTerm)}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            // Clear previous search results
            results.innerHTML = '';

            // Go through all search results
            data.forEach(tvShow => {

                const show = tvShow.show;

                // Create article
                const article = document.createElement("article");

                // Create heading
                const heading = document.createElement("h2");
                heading.textContent = show.name;

                // Create link
                const link = document.createElement("a");
                link.href = show.url;
                link.target = "_blank";
                link.textContent = "Show details";

                // Create image
                const image = document.createElement("img");

                image.src = show.image && show.image.medium
                    ? show.image.medium
                    : "https://placehold.co/210x295?text=Not%20Found";

                image.alt = show.name;

                // Create summary
                const summary = document.createElement("div");
                summary.innerHTML = show.summary || "";

                // Add elements to article
                article.appendChild(heading);
                article.appendChild(link);
                article.appendChild(image);
                article.appendChild(summary);

                // Add article to results
                results.appendChild(article);
            });
        });
});