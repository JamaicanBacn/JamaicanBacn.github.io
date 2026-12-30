// Text only. Never evaluate the contents of content.json as markup or JavaScript.
const portfolioMaps={"main":{"Maximus Darby | FPGA, RTL Verification & Embedded Systems":"navigation.maximus_darby_fpga_rtl_verification_embe","Physical models by":"navigation.physical_models_by","Nichloas Medland":"navigation.nichloas_medland","Electronics by Maximus Darby":"navigation.electronics_by_maximus_darby","▶ Real demo":"navigation.real_demo","Photos":"navigation.photos","Fullscreen":"navigation.fullscreen","Close ×":"navigation.close","Engineering profile":"resumes.interface.engineering_profile","Maximus Darby":"resumes.interface.maximus_darby","Engineering Science (Honours) student at Simon Fraser University":"resumes.interface.engineering_science_honours_student_at_s","Available year-round for engineering internships.":"resumes.interface.available_year_round_for_engineering_int","← Both résumés":"resumes.interface.both_resumes","Switch résumé":"resumes.interface.switch_resume","Fit page":"resumes.interface.fit_page","Fit width":"resumes.interface.fit_width","New tab ↗":"resumes.interface.new_tab","Download PDF ↓":"resumes.interface.download_pdf","Silicon Foundry":"navigation.silicon_foundry","Reduce effects":"navigation.reduce_effects","Automatic":"navigation.automatic","Performance":"navigation.performance","Balanced":"navigation.balanced","Ultra":"navigation.ultra","Work":"navigation.work","About":"navigation.about","Résumé":"navigation.resume","Email":"navigation.email","Simon Fraser University · Engineering Science":"homepage.education","Maximus":"homepage.firstName","Darby":"homepage.lastName","FPGA design · RTL verification · Embedded systems":"homepage.specialization","Available year-round for internships":"homepage.availability","Explore in 3D ↓":"homepage.exploreButton","Project results & PDFs ↗":"homepage.overviewButton","Physical models by Nichloas Medland":"navigation.physical_models_by_nichloas_medland","▶ Watch Real Demo":"navigation.watch_real_demo","View Photographs":"navigation.view_photographs","Explore project ↗":"navigation.explore_project","GitHub ↗":"navigation.github","Back to top ↑":"navigation.back_to_top","Burnaby, BC":"navigation.burnaby_bc","Scroll to explore ↓":"navigation.scroll_to_explore","← Projects":"navigation.projects","Inspect +":"navigation.inspect","Next →":"navigation.next","Scroll through the model ↓":"navigation.scroll_through_the_model"},"overview":{"Maximus Darby | Project results & résumés":"overview.pageTitle","← Interactive portfolio":"overview.backLink","med13@sfu.ca":"overview.email","GitHub":"overview.github","Maximus Darby":"overview.name","FPGA design · RTL verification · Embedded systems":"overview.specialization","Engineering Science (Honours) at Simon Fraser University":"overview.education","Available year-round for internships":"overview.availability","FPGA & RTL résumé · PDF":"overview.fpgaPDF","Embedded résumé · PDF":"overview.embeddedPDF","MD32 RISC-V core":"overview.md32Title","I designed a five-stage RV32IM core in Verilog with forwarding and hazard detection. My C++ tests ran 880,670 checks in Verilator. In a separate run, 1,130,873 retired instructions matched Spike across 100 random seeds.":"overview.md32Summary","RTL and verification ↗":"overview.md32Link","SDRAM on FPGA":"overview.sdramTitle","I adapted nand2mario’s design for 32-bit transfers and byte masking. A hardware sequencer tested all 8 MiB at 27 MHz on a Tang Nano 20K. UART logs recorded zero errors in 25,165,824 comparisons across 12 passes.":"overview.sdramSummary","Board test and UART logs ↗":"overview.sdramLink","Laser Gallery":"overview.galleryTitle","I programmed the infrared controllers and integrated six receivers, RGB rings and a servo. A BeagleY-AI controls target lighting through an Arduino Uno using my seven-byte USB protocol.":"overview.gallerySummary","Nichloas Medland built the physical models.":"overview.galleryCredit","Project code ↗":"overview.galleryLink","ESP32 gas monitor":"overview.gasTitle","I sampled two analog gas sensors and sent readings to a hub over ESP-NOW. The dashboard displays readings and device status. A servo operates the valve in response to an alarm.":"overview.gasSummary","Project source ↗":"overview.gasLink","Waveform generator":"overview.waveformTitle","Explore the signal generator design and its project files.":"overview.waveformSummary","Design files ↗":"overview.waveformLink"}};
let portfolioCopy={};
function portfolioText(path,fallback){
 const value=path.split('.').reduce((p,k)=>p&&Object.hasOwn(p,k)?p[k]:undefined,portfolioCopy);
 return typeof value==='string'?value:fallback;
}
function portfolioEscape(value){
 const div=document.createElement('div');div.textContent=value;
 return div.innerHTML.replaceAll('"','&quot;').replaceAll("'","&#39;");
}
const copyReady=(async()=>{
 if(location.protocol==='file:')return;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4000);
 try{
  const response=await fetch('content.json',{cache:'no-cache',signal:controller.signal});
  if(!response.ok)throw Error(response.status);
  portfolioCopy=await response.json();
 }catch(e){console.warn('Using original portfolio text',e)}
 finally{clearTimeout(timer)}
})();
async function applyPortfolioCopy(page){
 await copyReady;
 const map=portfolioMaps[page],walker=document.createTreeWalker(document,NodeFilter.SHOW_TEXT);
 for(let node;node=walker.nextNode();){
  if(node.parentElement?.closest('style,script,noscript'))continue;
  const key=node.data.trim();
  if(Object.hasOwn(map,key))node.data=node.data.replace(key,()=>portfolioText(map[key],key));
 }
 if(page!=='main')return;
 const a=window.galleryArchive;
 if(a){
  a.credits=portfolioText('gallery.credits',a.credits);
  for(const item of [...a.videos,...a.photos]){
   const path=item.chapters?'gallery.videos.clip_'+item.id:'gallery.photos.'+item.id;
   for(const key of ['title','category','description'])if(key in item)item[key]=portfolioText(path+'.'+key,item[key]);
   for(const m of item.chapters||[])m[1]=portfolioText(path+'.markers.'+m[0]+'s',m[1]);
  }
 }
 const script=document.createElement('script');script.src='portfolio.js';
 script.onerror=()=>location.replace('overview.html');
 document.body.append(script);
}
