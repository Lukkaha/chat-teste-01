const LS_USERS = 'chat_users_v1';
const LS_CURRENT = 'chat_current_v1';

function $(id){return document.getElementById(id)}

function getUsers(){return JSON.parse(localStorage.getItem(LS_USERS)||'null')}
function saveUsers(u){localStorage.setItem(LS_USERS,JSON.stringify(u))}
function getCurrentName(){return localStorage.getItem(LS_CURRENT)}
function setCurrentName(n){if(n) localStorage.setItem(LS_CURRENT,n); else localStorage.removeItem(LS_CURRENT)}

function seedIfEmpty(){if(getUsers()) return; const sample=[
  {username:'alice',password:'123',friends:['bob'],online:false},
  {username:'bob',password:'123',friends:['alice','carol'],online:false},
  {username:'carol',password:'123',friends:['bob'],online:false}
]; saveUsers(sample)}

function findUser(name){const u=getUsers()||[]; return u.find(x=>x.username===name)}
function updateUser(user){const users=getUsers(); const idx=users.findIndex(u=>u.username===user.username); if(idx>=0) users[idx]=user; else users.push(user); saveUsers(users)}

function showModal(id,show){const el=$(id); if(show) el.style.display='flex'; else el.style.display='none'}

function renderApp(){const currentName=getCurrentName(); if(!currentName){showModal('authModal',true); $('welcome').textContent='Faça login ou registre-se para começar.'; return} showModal('authModal',false);
  const user=findUser(currentName);
  if(!user){setCurrentName(null); renderApp(); return}
  $('welcome').textContent = `Bem-vindo, ${user.username}!`; $('logoutBtn').style.display='inline-block';
  renderFriends();
}

function renderFriends(filter=''){const list=$('friendsList'); list.innerHTML=''; const current=findUser(getCurrentName()); if(!current) return; const users=getUsers();
  const friends = current.friends.map(name=>users.find(u=>u.username===name)).filter(Boolean).filter(u=>u.username.toLowerCase().includes(filter.toLowerCase()));
  $('onlineCount').textContent = `${friends.filter(f=>f.online).length} online`;
  friends.forEach(f=>{
    const li=document.createElement('li');
    const left=document.createElement('div'); left.className='friend-left';
    const a=document.createElement('div'); a.className='avatar'; a.textContent=f.username.slice(0,1).toUpperCase();
    const nm=document.createElement('div'); nm.innerHTML=`<div class="name">${f.username}</div><div class="status">${f.online?'<span class="online-dot"></span>Online':'<span class="offline-dot"></span>Offline'}</div>`;
    left.appendChild(a); left.appendChild(nm);
    const right=document.createElement('div');
    const btn=document.createElement('button'); btn.textContent='Remover'; btn.style.background='#ef4444'; btn.style.color='#fff'; btn.style.border='none'; btn.style.padding='6px 8px'; btn.style.borderRadius='6px'; btn.onclick=()=>removeFriend(f.username);
    right.appendChild(btn);
    li.appendChild(left); li.appendChild(right);
    list.appendChild(li);
  })
}

function removeFriend(friendName){const currentName=getCurrentName(); if(!currentName) return; const users=getUsers(); const me=users.find(u=>u.username===currentName); const friend=users.find(u=>u.username===friendName); if(!me||!friend) return; me.friends = me.friends.filter(n=>n!==friendName); friend.friends = friend.friends.filter(n=>n!==currentName); saveUsers(users); renderFriends();}

function login(){const u=$('username').value.trim(); const p=$('password').value; const user=findUser(u); const msg=$('authMsg'); msg.textContent=''; if(!user){msg.textContent='Usuário não encontrado.'; return} if(user.password!==p){msg.textContent='Senha incorreta.'; return} user.online=true; updateUser(user); setCurrentName(u); renderApp();}

function register(){const u=$('username').value.trim(); const p=$('password').value; const msg=$('authMsg'); msg.textContent=''; if(!u||!p){msg.textContent='Preencha usuário e senha.'; return} if(findUser(u)){msg.textContent='Já existe usuário com esse nome — faça login.'; return} const users=getUsers()||[]; const me={username:u,password:p,friends:[],online:true}; users.push(me); saveUsers(users); setCurrentName(u); renderApp();}

function logout(){const name=getCurrentName(); if(!name) return; const user=findUser(name); if(user){user.online=false; updateUser(user)} setCurrentName(null); renderApp();}

function openAddFriend(){showModal('addFriendModal',true); $('friendName').value=''; $('addMsg').textContent=''; $('friendName').focus()}
function closeAddFriend(){showModal('addFriendModal',false)}

function confirmAdd(){const friendName=$('friendName').value.trim(); const msg=$('addMsg'); msg.textContent=''; const meName=getCurrentName(); if(!meName){msg.textContent='Faça login.'; return} if(friendName===meName){msg.textContent='Não é possível adicionar a si mesmo.'; return} const friend=findUser(friendName); if(!friend){msg.textContent='Usuário não encontrado.'; return} const me=findUser(meName); if(me.friends.includes(friendName)){msg.textContent='Já é amigo deste usuário.'; return}
  me.friends.push(friendName); friend.friends.push(meName); updateUser(me); updateUser(friend); msg.style.color='green'; msg.textContent='Amigo adicionado.'; renderFriends(); setTimeout(()=>closeAddFriend(),600);
}

function setup(){seedIfEmpty(); // wire events
  $('loginBtn').addEventListener('click',login);
  $('registerBtn').addEventListener('click',register);
  $('logoutBtn').addEventListener('click',logout);
  $('addFriendBtn').addEventListener('click',openAddFriend);
  $('cancelAdd').addEventListener('click',closeAddFriend);
  $('confirmAdd').addEventListener('click',confirmAdd);
  $('search').addEventListener('input',e=>renderFriends(e.target.value));
  window.addEventListener('storage',e=>{ if(e.key===LS_USERS||e.key===LS_CURRENT) renderApp(); });
  window.addEventListener('beforeunload',()=>{const name=getCurrentName(); if(name){const u=findUser(name); if(u){u.online=false; updateUser(u)}}});
  renderApp();
}

setup();
