const applyService = (servicename) => {
  db.collection('applications').add({
    userId:auth.currentUser.uid,
    serviceName:serviceName,
    status:'pending'
  }).then(() => {
    logAction('Apply service', auth.currentUser.email);
    alert('Application submitted')
  })
}
const loadUserApplication = () => {
  const list = document.getElementById('apps');
  list.innerHTML = '';

  db.collection('application')
  .where('userId','=', auth.currentUser.uid)
  .get()
  .then(snapshot => {
    snapshot.forEach(doc => {
      const li = document.createElement('li');
      li.innerText = doc.data().serviceName + '' - '' + doc.data().status;
      list.appendChild(li);
    })
  })
}