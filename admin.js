
const auth = firebase.auth();
const db = firebase.database();

auth.onAuthStateChanged(user => {
  if (user && user.email === "yaikobrohobot@gmail.com") {
    loadUsers();
  } else {
    alert("Access denied");
    window.location.href = "index.html";
  }
});

function loadUsers() {
  db.ref('users').once('value', snapshot => {
    const table = document.getElementById("usersTable");
    snapshot.forEach(child => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${child.val().email}</td>
                      <td>${child.val().approved ? "Approved" : "Pending"}</td>
                      <td><button onclick="approveUser('${child.key}')">Approve</button></td>`;
      table.appendChild(tr);
    });
  });
}

function approveUser(uid) {
  db.ref('users/' + uid).update({ approved: true });
  alert("User approved!");
  location.reload();
}
