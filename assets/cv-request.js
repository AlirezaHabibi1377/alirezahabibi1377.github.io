// Replace the empty string with your own Formspree form ID, e.g. the ID in https://formspree.io/f/your-id.
const CV_FORM_ID = "";
(() => {
 const dialog=document.getElementById('cv-dialog'), opener=document.getElementById('request-cv'), form=document.getElementById('cv-request-form'), status=document.getElementById('request-status'), submit=form.querySelector('[type=submit]');
 const configured=/^[a-zA-Z0-9]+$/.test(CV_FORM_ID);
 submit.disabled=!configured;
 function message(text){status.textContent=text;status.hidden=false;}
 opener.addEventListener('click',()=>{dialog.showModal();if(!configured){message('The request form is not yet available.');submit.disabled=true;}});
 document.getElementById('close-request').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>opener.focus());
 form.addEventListener('submit',async e=>{e.preventDefault();if(!configured)return;submit.disabled=true;submit.textContent='Submitting…';status.hidden=true;
 try{const response=await fetch('https://formspree.io/f/'+CV_FORM_ID,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!response.ok)throw Error('Request failed');form.reset();message('Thank you. Your request has been submitted for review.');}catch(error){message('Your request could not be submitted. Please try again later.');}finally{submit.disabled=false;submit.textContent='Submit request';}});
})();