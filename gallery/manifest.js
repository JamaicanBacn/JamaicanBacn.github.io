window.galleryArchive={
credits:'Physical models by Nichloas Medland   ·   Electronics by Maxim',
videos:[
['Front view • concealed target','The centre door opens between the two standing figures. Look for the white ring inside.',[[0,'Overview'],[18,'Before the reveal'],[25,'Door reveal'],[40,'Jar response']]],
['Earlier hardware test','A bare backdrop makes the changes in the illuminated rings easy to follow.',[[0,'Target test'],[10,'Wide view']]],
['Two players • full round','Both players face the same installation. Follow the change in their aim as the targets switch.',[[0,'Opening'],[19,'Two controllers'],[44,'Final exchanges']]],
['Two players • side view','The side angle shows the distance from the controllers to the infrared receivers.',[[0,'Approach'],[15,'Playing position'],[34,'Side view']]]
].map(([title,description,chapters],id)=>({id,title,description,chapters,file:id+'.mp4',poster:id+'.jpg'})),
photos:[
['PCEC2349','Installation','Daylight overview'],['STXX7718','Installation','Five exposed targets'],['QZZR0310','Installation','Completed cabinet'],['TRCT0337','Installation','Touchscreen and playing surface'],['XBOZ6313','Installation','Front elevation'],['RTPL5339','Installation','Cabinet depth'],['TLBS6402','Models','Chest receiver and jar targets'],['XSMM7890','Gameplay','Both players aiming at the gallery'],['WPVY5544','Sarcophagus','White ring inside the open chamber'],['ILQT5887','Models','Ring illumination in low light'],['MYOQ0623','Models','Light spill on the wrapping'],['QZYE3004','Models','Left figure and jars'],['USVD1343','Models','Left chest surround'],['SZWU4118','Sarcophagus','Pharaoh face and door profile'],['SBJO0575','Sarcophagus','Closed chamber'],['EERV1905','Electronics','Front bezel and lead routing'],['TLBF9756','CAD','Target assembly in axial order'],['BADQ3215','Controllers','Battery inside the grip'],['IMG_2279','Controllers','Open controller on the workbench'],['IMG_2280','Controllers','Board and switch connections'],['GFSZ4061','Development','Early assembly before finishing']
].map(([id,category,title])=>({id,title,category,file:id+'.jpg',thumb:id+'-s.jpg'}))
}
