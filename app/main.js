(() => {
  const V=window.ChinaViews;
  const routes={'/':'overview','/population':'population','/economy':'economy','/regions':'regions','/indicators':'indicators'};
  const view=document.getElementById('view');
  let selected='gdp', sortKey='gdp', sortDirection=-1;
  function wireRegions(){
    view.querySelectorAll('.sort-button').forEach(button=>button.addEventListener('click',()=>{
      const key=button.dataset.key;
      sortDirection=sortKey===key?-sortDirection:(key==='name'?1:-1);
      sortKey=key;
      const rows=[...window.ChinaData.provinces].sort((a,b)=>sortDirection*(key==='name'?a.name.localeCompare(b.name):a[key]-b[key]));
      document.querySelector('#regions-table tbody').innerHTML=V.regionRows(rows);
      view.querySelectorAll('th[data-sort]').forEach(th=>{
        const active=th.dataset.sort===key;
        th.setAttribute('aria-sort',active?(sortDirection===1?'ascending':'descending'):'none');
        th.querySelector('span').textContent=active?(sortDirection===1?'↑':'↓'):'↕';
      });
    }));
  }
  function wireIndicators(){
    const input=document.getElementById('indicator-search'), list=document.getElementById('indicator-list');
    function filter(){
      const result=V.indicatorList(input.value,selected);
      list.innerHTML=result.html;
      document.getElementById('results-count').textContent=`${result.count} indicator${result.count===1?'':'s'}`;
    }
    input.addEventListener('input',filter);
    list.addEventListener('click',event=>{
      const button=event.target.closest('[data-indicator]');
      if(!button)return;
      selected=button.dataset.indicator;
      document.getElementById('indicator-detail').innerHTML=V.indicatorDetail(selected);
      filter();
    });
  }
  function render(){
    const path=location.hash.slice(1)||'/', route=routes[path]||'overview';
    view.innerHTML=V[route]();
    document.title=`${route==='overview'?'Overview':route[0].toUpperCase()+route.slice(1)} | China in Figures`;
    document.querySelectorAll('nav a').forEach(link=>{
      if(link.getAttribute('href')==='#'+(routes[path]?path:'/'))link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    if(route==='regions'){sortKey='gdp';sortDirection=-1;wireRegions();}
    if(route==='indicators'){selected='gdp';wireIndicators();}
  }
  window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
  render();
})();
