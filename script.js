document.querySelectorAll('[data-choice]').forEach(function(b){
  b.addEventListener('click',function(){
    document.getElementById('choice').value=b.dataset.choice;
    document.getElementById('join').scrollIntoView({behavior:'smooth'});
  });
});
document.getElementById('joinForm').addEventListener('submit',function(e){
  e.preventDefault();
  var n=document.getElementById('name').value.trim();
  var p=document.getElementById('phone').value.replace(/\s/g,'');
  var c=document.getElementById('choice').value;
  var m=document.getElementById('msg');
  if(n.length<2){m.textContent='اكتب اسمك من فضلك';m.className='msg err';return;}
  if(!/^(05\d{8}|\+9665\d{8}|009665\d{8})$/.test(p)){m.textContent='اكتب رقم جوال سعودي صحيح مثل 05XXXXXXXX';m.className='msg err';return;}
  m.textContent='تم استلام طلبك يا '+n+' ('+c+'). هذا عرض تجريبي ولم يتم إرسال أي شيء.';m.className='msg ok';
  document.getElementById('name').value='';document.getElementById('phone').value='';
});
