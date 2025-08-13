
const auth = firebase.auth();
const db = firebase.database();

function register() {
  const email = document.getElementById("regEmail").value;
  const pass = document.getElementById("regPassword").value;
  auth.createUserWithEmailAndPassword(email, pass)
    .then(userCred => {
      db.ref('users/' + userCred.user.uid).set({ email: email, approved: false });
      alert("Registered! Waiting for admin approval.");
    }).catch(err => alert(err.message));
}

function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  auth.signInWithEmailAndPassword(email, pass)
    .then(userCred => {
      db.ref('users/' + userCred.user.uid).once('value').then(snapshot => {
        if (snapshot.val().approved) {
          window.location.href = "https://rohobotya.github.io/www.zowipromotion.com/";
        } else {
          alert("Not approved yet.");
          auth.signOut();
        }
      });
    }).catch(err => alert(err.message));
}

function sendReset() {
  const email = document.getElementById("email").value;
  if (!email) return alert("Enter your email first");
  auth.sendPasswordResetEmail(email).then(() => alert("Password reset email sent!"))
    .catch(err => alert(err.message));
}
