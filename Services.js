const logAction = (action, userEmail) => {
  window.db.collection("logs").add({ action, userEmail, timestamp: new Date() });
};

const createService = () => {
  const name = document.getElementById("serviceName").value;
  const desc = document.getElementById("serviceDesc").value;
  window.db.collection("service").add({ name, description: desc }).then(() => {
    logAction('Create Service', window.auth.currentUser.email);
    alert('Service Created');
    loadServices();
  });
};

const loadServices = () => {
  const list = document.getElementById('services');
  list.innerHTML = '';
  window.db.collection('service').get().then(snapshot => {
    snapshot.forEach(doc => {
      const li = document.createElement('li');
      li.innerText = doc.data().name;
      list.appendChild(li);
    });
  });
};

const loadUserApplication = () => {
  const list = document.getElementById('apps');
  list.innerHTML = '';
  // Assuming applications collection with userId and serviceName
  window.db.collection('applications').get().then(snapshot => {
    snapshot.forEach(doc => {
      if (doc.data().userId === window.auth.currentUser.uid) {
        const li = document.createElement('li');
        li.innerText = doc.data().serviceName || 'Application';
        list.appendChild(li);
      }
    });
  });
};

window.logAction = logAction;
window.createService = createService;
window.loadServices = loadServices;
window.loadUserApplication = loadUserApplication;