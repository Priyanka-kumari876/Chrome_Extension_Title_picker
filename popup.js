document.querySelector('.getTitleBtn').addEventListener('click', async () => {
  let [tab] = await chrome.tabs.query({active: true, currentWindow: true});
  document.querySelector('.displayTitle').textContent = tab.title;
   try{
      await navigator.clipboard.writeText(tab.title);
    }catch(err){
      console.log(err);
    }
});

