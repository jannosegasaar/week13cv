document.addEventListener('DOMContentLoaded', () => {
  const $ = (sel) => document.querySelector(sel);

  const nameEl   = $('#cvName');
  const ageEl    = $('#cvAge');
  const emailEl  = $('#cvEmail');
  const skillsUl = $('#skillsList');

  fetch('cv.json')
    .then(res => {
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      return res.json();
    })
    .then(data => {
      // Põhiandmed
      nameEl.textContent  = `${data.firstName} ${data.lastName}`;
      ageEl.textContent   = `Vanus: ${data.age}`;
      emailEl.textContent = data.email;

      // Oskused
      skillsUl.innerHTML = '';
      (data.skills || []).forEach(skill => {
        const li = document.createElement('li');
        li.textContent = skill;
        skillsUl.appendChild(li);
      });
    })
    .catch(err => {
      console.error(err);
    });
});
