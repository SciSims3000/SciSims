/* SciSims collapsible sections | v1.0.0 | opt-in, no DOM rewriting */
(() => {
  'use strict';
  const selector='details[data-scisims-section]';
  document.addEventListener('click', event => {
    const button=event.target.closest?.('button[data-scisims-section-action]');
    if(!button||button.disabled)return;
    const action=button.dataset.scisimsSectionAction;
    if(!['expand','collapse'].includes(action))return;
    const id=button.dataset.scisimsSectionScope;
    const root=id?document.getElementById(id):button.closest('[data-scisims-section-group]')||document;
    if(!root)return;
    for(const section of root.querySelectorAll(selector)){
      if(section.closest('[hidden],.hidden,[aria-hidden="true"]'))continue;
      if(section.hasAttribute('data-scisims-section-protected'))continue;
      section.open=action==='expand';
    }
  });
})();
