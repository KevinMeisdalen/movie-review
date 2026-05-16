const url = new URL(location.href);
const movieId = url.searchParams.get("id");
const movieTitle = url.searchParams.get("title");
const APILINK = `http://localhost:8000/api/v1/reviews/`;
const main = document.getElementById("section");
const title = document.getElementById("title");

title.innerHTML = movieTitle;

const div_new = document.createElement('div');
div_new.innerHTML = `
  <div class="card edit-mode">
    <p class="edit-label">New Review</p>
    <p class="edit-label">Review</p>
    <input class="edit-input" type="text" id="new_review" value="">
    <p class="edit-label">User</p>
    <input class="edit-input" type="text" id="new_user" value="">
    <div class="card-actions">
      <a href="#" class="btn-save" onclick="saveReview('new_review', 'new_user')">💾 Save</a>
    </div>
  </div>
`
main.appendChild(div_new)

returnReviews(APILINK)

function returnReviews(url) {
  fetch(url + "movie/" + movieId).then(res => res.json())
    .then(function(data) {
      console.log(data);
      data.forEach(review => {
        const div_card = document.createElement('div');
        div_card.innerHTML = `
          <div class="card" id="${review._id}">
            <p><strong>Review: </strong>${review.review}</p>
            <p><strong>User: </strong>${review.user}</p>
            <div class="card-actions">
              <a href="#" class="btn-edit" onclick="editReview(\`${review._id}\`, \`${review.review}\`, \`${review.user}\`)">✏️ Edit</a>
              <a href="#" class="btn-delete" onclick="deleteReview(\`${review._id}\`)">🗑️ Delete</a>
            </div>
          </div>
        `
        main.appendChild(div_card)
      })
    });
}

function editReview(id, review, user) {
  const element = document.getElementById(id)
  const reviewInputId = "review" + id
  const userInputId = "user" + id

  element.classList.add("edit-mode")
  element.innerHTML = `
    <p class="edit-label">Review</p>
    <input class="edit-input" type="text" id="${reviewInputId}" value="${review}">
    <p class="edit-label">User</p>
    <input class="edit-input" type="text" id="${userInputId}" value="${user}">
    <div class="card-actions">
      <a href="#" class="btn-save" onclick="saveReview('${reviewInputId}', '${userInputId}', '${id}')">💾 Save</a>
      <a href="#" class="btn-cancel" onclick="cancelEdit('${id}', '${review}', '${user}')">✕ Cancel</a>
    </div>
  `
}

function cancelEdit(id, review, user) {
  const element = document.getElementById(id)
  element.classList.remove("edit-mode")
  element.innerHTML = `
    <p><strong>Review: </strong>${review}</p>
    <p><strong>User: </strong>${user}</p>
    <div class="card-actions">
      <a href="#" class="btn-edit" onclick="editReview(\`${id}\`, \`${review}\`, \`${user}\`)">✏️ Edit</a>
      <a href="#" class="btn-delete" onclick="deleteReview(\`${id}\`)">🗑️ Delete</a>
    </div>
  `
}

function saveReview(reviewInputId, userInputId, id="") {
  const review = document.getElementById(reviewInputId).value;
  const user = document.getElementById(userInputId).value;

  if (id) {
    fetch(APILINK + id, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json, text/plain, */*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({"user": user, "review": review})
    }).then(res => res.json())
      .then(res => {
        console.log(res)
        location.reload()
      });
  } else {
    fetch(APILINK + "new", {
      method: 'POST',
      headers: {
        'Accept': 'application/json, text/plain, */*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({"user": user, "review": review, "movieId": movieId})
    }).then(res => res.json())
      .then(res => {
        console.log(res)
        location.reload()
      });
  }
}

function deleteReview(id) {
  fetch(APILINK + id, {
    method: 'DELETE'
  }).then(res => res.json())
    .then(res => {
      console.log(res)
      location.reload()
    })
}
