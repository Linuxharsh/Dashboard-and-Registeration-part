const registerUser = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;
  window.auth.createUserWithEmailAndPassword(email, password).then((res) => {
    return window.db.collection("users").doc(res.user.uid).set({ email, role });
  }).then(() => {
    logAction('Register', email);
    alert('Register successfully');
    window.location.href = 'first.html';
  }).catch(err => alert(err.message));
};

const loginUser = () => {
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;
  window.auth.signInWithEmailAndPassword(email, password).then(() => {
    alert('Login successful');
    window.location.href = 'Dashboard-user.html';
  }).catch(err => alert(err.message));
};

const logoutUser = () => {
  logAction('logout', window.auth.currentUser.email);
  window.auth.signOut().then(() => window.location.href = 'first.html');
};

window.registerUser = registerUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;