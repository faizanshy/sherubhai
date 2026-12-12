const toast = document.getElementById('toast');
let toastTimer;
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'), 2800);
}
document.getElementById('bonusBtn').addEventListener('click',()=>showToast('✨ Sheru says: You have unlimited pretend fun coins!'));
document.getElementById('exploreBtn').addEventListener('click',()=>document.getElementById('wallet').scrollIntoView({behavior:'smooth'}));
document.getElementById('newGoalBtn').addEventListener('click',()=>showToast('💭 Dream up a new goal — this is a pretend demo!'));
document.getElementById('rewardBtn').addEventListener('click',()=>showToast('🎉 Surprise! You are officially a Super Saver!'));
