const list = document.getElementById('contactList');
let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
render();

document.getElementById('addBtn').onclick = () => {
  const fn = firstName.value.trim();
  const ln = lastName.value.trim();
  const ph = phone.value.trim();
  const em = email.value.trim();
  if(!fn || !ln || !ph || !em) return;

  contacts.push({firstName:fn, lastName:ln, phone:ph, email:em});
  localStorage.setItem('contacts', JSON.stringify(contacts));
  clear();
  render();
};

function render(){
  list.innerHTML='';
  contacts.forEach((c,i)=>{
    const li=document.createElement('li');
    li.innerHTML = 
    `<span>${c.firstName} ${c.lastName} | ${c.phone} | ${c.email}</span>`;
    const edit=document.createElement('button');
    edit.textContent="Редагувати";
    edit.className="edit";
    edit.onclick=()=>editContact(i);

    const del=document.createElement('button');
    del.textContent="X";
    del.className="delete";
    del.onclick=()=>{ contacts.splice(i,1);
      localStorage.setItem('contacts', JSON.stringify(contacts)); render(); };

    li.appendChild(edit);
    li.appendChild(del);
    list.appendChild(li);
  });
}

function editContact(i){
  const c=contacts[i];
  firstName.value=c.firstName;
  lastName.value=c.lastName;
  phone.value=c.phone;
  email.value=c.email;

  document.getElementById('addBtn').textContent="Зберегти";

  document.getElementById('addBtn').onclick = () => {
    contacts[i]={firstName:firstName.value, lastName:lastName.value,
        phone:phone.value, email:email.value};
    localStorage.setItem('contacts', JSON.stringify(contacts));
    clear();
    render();
    document.getElementById('addBtn').textContent="Додати";
    document.getElementById('addBtn').onclick = () => {
      const fn = firstName.value.trim();
      const ln = lastName.value.trim();
      const ph = phone.value.trim();
      const em = email.value.trim();
      if(!fn || !ln || !ph || !em) return;

      contacts.push({firstName:fn, lastName:ln, phone:ph, email:em});
      localStorage.setItem('contacts', JSON.stringify(contacts));
      clear();
      render();
    };
  };
}

function clear(){
  firstName.value=''; lastName.value=''; phone.value=''; email.value='';
}
