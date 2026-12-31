S={}
S['en']=dict(step='Question',back='Back',edit='Change Your Answers',again='Check Another Space',
 q=dict(
  type=dict(t='What do you want to open?',o=[['clinic','Specialist clinic, such as dermatology or orthopedics'],['dental','Dental clinic'],['center','General medical center with several specialties, no inpatient beds'],['physio','Physiotherapy center'],['lab','Laboratory or imaging center'],['hosp','Hospital with inpatient beds'],['pharm','Pharmacy open to the public']]),
  owner=dict(t='Who will own it?',o=[['qatari','Qatari owners only'],['mixed','Qatari and foreign partners'],['foreign','Foreign owners only']]),
  stage=dict(t='Where are you with the lease?',o=[['look','Still looking for a space'],['talk','Found a space, nothing paid or signed'],['paid','Paid a deposit or reservation'],['signed','Already signed the lease']]),
  space=dict(t='What is the space now?',o=[['clinic','A clinic, or it was one before'],['shop','A shop or office'],['villa','A villa'],['new','A new or empty unit']]),
  use=dict(t='Has the municipality approved the building for healthcare use?',h='Ask to see the paper. MOPH asks for this approval at the first step.',o=[['yes','Yes, I have seen the paper'],['said','The landlord says yes, but I have no paper'],['no','No, or it was refused'],['ask','I have not asked']]),
  deed=dict(t='Will the landlord give you the title deed and ownership papers?',o=[['yes','Yes, I have copies'],['soon','Promised, but not received'],['no','No, they refused'],['ask','I have not asked']]),
  door=dict(t='Does the shop have its own door to the street?',h='It should not connect to a home or another shop.',o=[['yes','Yes'],['no','No'],['unsure','Not sure']]),
  exit=dict(t='Can you leave the lease and get your deposit back if the ministry refuses the space?',o=[['yes','Yes, it is written in the lease'],['no','No'],['unsure','Not sure, or no lease yet']]),
  plan=dict(t='Has a healthcare designer checked the floor plan for your type of facility?',o=[['yes','Yes'],['no','No, or not yet']]),
  director=dict(t='Who will be your medical director?',o=[['spec','A doctor with a specialist license in Qatar'],['gp','A general practitioner'],['other','A dentist, physiotherapist or other professional'],['none','I have not found one']]),
  pharmacist=dict(t='Do you have a pharmacist with a valid DHP license to run it?',o=[['yes','Yes'],['no','Not yet']])),
 short=dict(type='Type',owner='Owners',stage='Lease',space='Space now',use='Municipality approval',deed='Title deed',door='Own street door',exit='Exit if refused',plan='Floor plan checked',director='Medical director',pharmacist='Licensed pharmacist'),
 tag={3:'Stop',2:'Fix first',1:'Good to know'},
 v=dict(owner=['bad','A pharmacy needs a Qatari partner','Foreign owners can’t open a pharmacy on their own. Settle the partnership before you sign any lease.'],
  hosp=['bad','A hospital needs a Qatari partner','Foreign owners can’t open a facility with inpatient beds on their own. Settle the ownership before you sign any lease.'],
  stop=['bad','Don’t sign this lease yet','Your answers show a problem that could leave you paying rent on a place you can’t open.'],
  fix=['ask','Fix these before you sign','Nothing here rules the space out, but you would be signing with open questions.'],
  signed=['ask','You have signed, so act on these now','Start with the first point. Don’t spend on the fit-out until it is clear.'],
  look=['ask','Check these before you choose a space','Use the message below for every landlord, so you can drop a bad space early.'],
  clear=['go','Your answers show no problem','That is a good sign, not an approval. Have the papers and the floor plan checked against each other before you commit.']),
 f=dict(
  pharmOwner=['A pharmacy needs a Qatari partner','The official pharmacy license service says the applicant must be a Qatari national aged 21 or over. Bring in a real partner before you look at shops. Putting the business in someone’s name to hide the real owner is against the law.'],
  pharmMixed=['Your Qatari partner must make the application','The official pharmacy license service says the applicant must be a Qatari national aged 21 or over. Agree each partner’s share and have it confirmed before you sign the lease.'],
  doorNo=['The shop needs its own street door','A pharmacy can’t open into a home or another shop. Look for a different unit, or ask us whether this one can be changed.'],
  doorAsk=['Check the shop’s entrance','Visit the unit and confirm it has its own door to the street and no opening into a home or another shop.'],
  pharmFirst=['Get the first approval before you sign','The first step asks for the application form and the owner’s ID. The lease is only asked for at the second step, so apply first and commit after.'],
  useNo=['The building is not approved for healthcare','MOPH asks for the municipality’s approval of the building at the first step. Without it, your file can’t move. Don’t spend more on this space until the approval is issued.'],
  useSaid=['Ask for the municipality approval in writing','The landlord’s word is not enough. MOPH needs a copy of the approval, so get it before you spend more.'],
  useAsk=['Ask whether healthcare use is approved','A space that works as a shop, office or home may still be refused as a clinic. MOPH needs a copy of the municipality’s approval at the first step.'],
  deedNo=['The landlord won’t share the title deed','MOPH asks for the ownership papers and the title deed or sales contract at the first step. If the landlord won’t give them, you can’t apply with this space.'],
  deedAsk=['Get the title deed now','MOPH asks for the ownership papers and the title deed or sales contract at the first step. Check that the name matches the landlord on your lease.'],
  plan=['Have the floor plan checked first','Rooms, sinks, access and patient flow depend on your type of facility. If walls or plumbing have to move later, you pay for it.'],
  exitNo=['The lease has no way out','If you rent, the lease goes in with your first MOPH application, before the ministry has approved the place. A refusal would leave you with the rent. Ask for the exit clause below.'],
  exitSigned=['Your lease has no way out','Ask the landlord for a signed addition to the lease that lets you leave if the space is refused. It is easier to agree now than after a refusal.'],
  exitAsk=['Get an exit clause in writing','You can sign and still be refused. The lease should let you leave and get your deposit back if the space is not approved.'],
  owner=['You don’t need a Qatari partner for outpatient care','This applies while you have no inpatient beds. Adding beds later changes the rule. Have your exact business activity checked before you register. MOPH also asks for a copy of the owner’s Qatar ID at the first step, so plan for this if you live abroad.'],
  hospForeign=['Inpatient beds need a Qatari partner','You have two choices: bring in a Qatari partner with at least 51%, or open an outpatient clinic or medical center without beds, which foreigners can own.'],
  hospMixed=['Your Qatari partner needs at least 51%','This applies to any facility with inpatient beds. Check that the shares in your partnership agreement match before you sign the lease.'],
  gp=['A general practitioner may not be accepted','MOPH’s published condition for a new medical director is a specialist license and a degree in medicine. Find a specialist, or get MOPH’s answer in writing.'],
  other=['Check the medical director with MOPH','The published condition is a specialist license and a degree in medicine. Ask MOPH what it accepts for your type of clinic before you name this person.'],
  none=['Start looking for your medical director','You need a doctor with a specialist license and a degree in medicine. If you hire from abroad, licensing can take months while you pay rent.'],
  pharmacist=['Find your pharmacist early','The final step needs the pharmacist’s license. If you hire from abroad, licensing can take months while you pay rent.'],
  oldClinic=['The old license does not pass to you','A former clinic can save fit-out work, but you still need your own approval. Ask why the last one closed.'],
  villa=['A villa needs extra care','The healthcare approval must cover that villa, and the plan still has to pass MOPH and Civil Defence.'],
  xray=['X-ray needs its own papers','If you plan to use radiation equipment, MOPH asks for a radiation license. The room also needs protection, so include it in the floor plan.'],
  drawings=['Wait for the drawings approval before you build','Since April 2026, clinic drawings can be submitted through the Ministry of Municipality’s Building Permit System, once you have MOPH’s first approval letter. Don’t start the fit-out before that.']),
 end=dict(
  owner=['Choose the Right Ownership First','Tell us whether you already have a Qatari partner. We will explain the pharmacy route and what you can own without a partner.','Ask About Your Options'],
  hosp=['Choose the Right Ownership First','Tell us what you want to treat and whether you really need beds. We will explain the two routes.','Ask About Your Options'],
  stop=['Get Your Space Checked Before You Sign','Send us the location, the floor plan and the landlord’s papers. We will tell you whether to fix it or walk away.','Get Your Space Checked'],
  fix=['Get Your Space Checked Before You Sign','Send us the location, the floor plan and the landlord’s papers. We will check them together and tell you what is missing.','Get Your Space Checked'],
  signed=['Get Your File Checked Now','Send us the signed lease, the floor plan and the landlord’s papers. We will tell you what to fix first.','Get Your File Checked'],
  look=['Get Your Space Checked Before You Pay','When you find a space, send us the location and the floor plan. We will check it before you pay a deposit.','Send Your Requirements'],
  clear=['Get Your Papers Checked','Send us the lease, the floor plan and the landlord’s papers. We will look for what these questions can’t show.','Get Your Papers Checked']),
 msg=dict(t='Send This to Your Landlord',tSigned='Send This to Your Landlord Today',p='It asks only for what is still missing in your answers.',copy='Copy the Message',ar='Show it in Arabic',en='Show it in English',done='Copied',fail='Select the text and copy it',law='The exit clause is a starting point. Have a lawyer check the final lease.'),
 rent=dict(t='What Waiting Could Cost You',p='MOPH’s own work takes about 39 days for a complete file. Fit-out, equipment and staff licenses usually add months.',l='Monthly rent in QAR',r='3 months of rent is QAR {a}. 6 months is QAR {b}. That is before your first patient.'),
 note='This check uses your answers and published rules. It is not an approval. MOPH, the municipality and Civil Defence make the final decision.',
 wa=dict(hi='Hi Meem, I used the clinic lease check.',owner='I want to open a pharmacy and need advice on ownership.',hosp='I want to open a hospital and need advice on ownership.',stop='It says I should not sign yet.',fix='I have points to fix before I sign.',signed='I have already signed and need help.',look='I am looking for a space.',clear='I want my papers checked.',area='Area or location:'))
S['ar']=dict(step='السؤال',back='رجوع',edit='عدّل إجاباتك',again='افحص مكاناً آخر',
 q=dict(
  type=dict(t='ماذا تريد أن تفتح؟',o=[['clinic','عيادة تخصصية، مثل الجلدية أو العظام'],['dental','عيادة أسنان'],['center','مركز طبي عام بأكثر من تخصص، من دون أسرّة تنويم'],['physio','مركز علاج طبيعي'],['lab','مختبر أو مركز أشعة'],['hosp','مستشفى بأسرّة تنويم'],['pharm','صيدلية مفتوحة للجمهور']]),
  owner=dict(t='من سيملك المنشأة؟',o=[['qatari','ملاك قطريون فقط'],['mixed','شركاء قطريون وأجانب'],['foreign','ملاك أجانب فقط']]),
  stage=dict(t='إلى أين وصلت في عقد الإيجار؟',o=[['look','ما زلت أبحث عن مكان'],['talk','وجدت مكاناً ولم أدفع أو أوقّع شيئاً'],['paid','دفعت تأميناً أو مبلغ حجز'],['signed','وقّعت العقد']]),
  space=dict(t='ما وضع المكان الآن؟',o=[['clinic','عيادة، أو كان عيادة من قبل'],['shop','محل أو مكتب'],['villa','فيلا'],['new','وحدة جديدة أو فارغة']]),
  use=dict(t='هل وافقت البلدية على استخدام المبنى للرعاية الصحية؟',h='اطلب رؤية الموافقة. تطلبها وزارة الصحة العامة في المرحلة الأولى.',o=[['yes','نعم، اطلعت على الموافقة'],['said','المالك يقول نعم، لكن ليس لدي مستند'],['no','لا، أو رُفض الطلب'],['ask','لم أسأل بعد']]),
  deed=dict(t='هل سيعطيك المالك سند الملكية وأوراق الأرض؟',o=[['yes','نعم، لدي نسخ منها'],['soon','وعدني بها ولم أستلمها'],['no','لا، رفض ذلك'],['ask','لم أسأل بعد']]),
  door=dict(t='هل للمحل باب مستقل على الشارع؟',h='يجب ألا يتصل بمنزل أو بمحل آخر.',o=[['yes','نعم'],['no','لا'],['unsure','غير متأكد']]),
  exit=dict(t='هل يمكنك إنهاء العقد واسترداد التأمين إذا رفضت الوزارة المكان؟',o=[['yes','نعم، هذا مكتوب في العقد'],['no','لا'],['unsure','غير متأكد، أو لا يوجد عقد بعد']]),
  plan=dict(t='هل راجع مصمم منشآت صحية المخطط بحسب نوع منشأتك؟',o=[['yes','نعم'],['no','لا، أو ليس بعد']]),
  director=dict(t='من سيكون المدير الطبي؟',o=[['spec','طبيب لديه ترخيص أخصائي في قطر'],['gp','طبيب عام'],['other','طبيب أسنان أو أخصائي علاج طبيعي أو ممارس آخر'],['none','لم أجد مديراً طبياً بعد']]),
  pharmacist=dict(t='هل لديك صيدلي بترخيص DHP ساري لإدارة الصيدلية؟',o=[['yes','نعم'],['no','ليس بعد']])),
 short=dict(type='النوع',owner='الملاك',stage='الإيجار',space='وضع المكان',use='موافقة البلدية',deed='سند الملكية',door='باب مستقل على الشارع',exit='الخروج عند الرفض',plan='مراجعة المخطط',director='المدير الطبي',pharmacist='صيدلي مرخّص'),
 tag={3:'توقف',2:'عالج هذا أولاً',1:'معلومة مهمة'},
 v=dict(owner=['bad','الصيدلية تحتاج إلى شريك قطري','لا يمكن للملاك الأجانب وحدهم فتح صيدلية. احسم الشراكة قبل توقيع أي عقد إيجار.'],
  hosp=['bad','المستشفى يحتاج إلى شريك قطري','لا يمكن للملاك الأجانب وحدهم فتح منشأة بأسرّة تنويم. احسم الملكية قبل توقيع أي عقد إيجار.'],
  stop=['bad','لا توقّع هذا العقد الآن','تُظهر إجاباتك مشكلة قد تجعلك تدفع إيجار مكان لا تستطيع افتتاحه.'],
  fix=['ask','عالج هذه النقاط قبل التوقيع','لا يوجد ما يستبعد المكان، لكنك ستوقّع وهناك أسئلة بلا إجابة.'],
  signed=['ask','لقد وقّعت العقد، فابدأ بهذه النقاط الآن','ابدأ بالنقطة الأولى، ولا تنفق على التجهيز قبل أن تتضح.'],
  look=['ask','تحقق من هذه النقاط قبل اختيار المكان','أرسل الرسالة أدناه إلى كل مالك لتستبعد المكان غير المناسب مبكراً.'],
  clear=['go','لا تُظهر إجاباتك أي مشكلة','هذه علامة جيدة وليست موافقة. اطلب مراجعة الأوراق مع المخطط قبل أن تلتزم.']),
 f=dict(
  pharmOwner=['الصيدلية تحتاج إلى شريك قطري','تشترط خدمة ترخيص الصيدليات الرسمية أن يكون مقدّم الطلب قطرياً وألا يقل عمره عن 21 سنة. أدخل شريكاً حقيقياً قبل أن تبحث عن محل. وتسجيل النشاط باسم شخص آخر لإخفاء المالك الحقيقي مخالف للقانون.'],
  pharmMixed=['يجب أن يقدّم الشريك القطري الطلب','تشترط خدمة ترخيص الصيدليات الرسمية أن يكون مقدّم الطلب قطرياً وألا يقل عمره عن 21 سنة. اتفقوا على حصة كل شريك وتأكدوا منها قبل توقيع عقد الإيجار.'],
  doorNo=['يحتاج المحل إلى باب مستقل على الشارع','لا يجوز أن تُفتح الصيدلية على منزل أو محل آخر. ابحث عن وحدة أخرى، أو اسألنا هل يمكن تعديل هذه الوحدة.'],
  doorAsk=['تأكد من مدخل المحل','زر الوحدة وتأكد من أن لها باباً مستقلاً على الشارع ولا تتصل بمنزل أو محل آخر.'],
  pharmFirst=['احصل على الموافقة المبدئية قبل التوقيع','تطلب المرحلة الأولى نموذج التسجيل وبطاقة المالك. أما عقد الإيجار فيُطلب في المرحلة الثانية، لذلك قدّم الطلب أولاً ثم التزم بالمكان.'],
  useNo=['المبنى غير معتمد للرعاية الصحية','تطلب وزارة الصحة العامة موافقة البلدية على المبنى في المرحلة الأولى، ولا يتقدم ملفك من دونها. لا تنفق المزيد على هذا المكان قبل صدور الموافقة.'],
  useSaid=['اطلب موافقة البلدية مكتوبة','كلام المالك لا يكفي. تحتاج الوزارة إلى نسخة من الموافقة، فاحصل عليها قبل أن تنفق المزيد.'],
  useAsk=['اسأل هل الاستخدام الصحي معتمد','قد يصلح المكان محلاً أو مكتباً أو منزلاً ويُرفض كعيادة. تحتاج الوزارة إلى نسخة من موافقة البلدية في المرحلة الأولى.'],
  deedNo=['المالك لا يريد تقديم سند الملكية','تطلب الوزارة أوراق ملكية الأرض وسند الملكية أو عقد البيع في المرحلة الأولى. إذا رفض المالك تقديمها، فلن تستطيع التقديم بهذا المكان.'],
  deedAsk=['استلم سند الملكية الآن','تطلب الوزارة أوراق ملكية الأرض وسند الملكية أو عقد البيع في المرحلة الأولى. تأكد من أن الاسم يطابق اسم المؤجر في العقد.'],
  plan=['اطلب مراجعة المخطط أولاً','تعتمد الغرف والمغاسل والمداخل وحركة المرضى على نوع منشأتك. وإذا لزم نقل الجدران أو التمديدات لاحقاً، فستتحمل أنت التكلفة.'],
  exitNo=['لا يوجد مخرج في العقد','إذا كان المكان مستأجراً، يُرفق عقد الإيجار بالطلب الأول قبل أن توافق الوزارة على المكان. وإذا رفضته، فسيبقى الإيجار عليك. اطلب إضافة شرط الخروج أدناه.'],
  exitSigned=['لا يوجد مخرج في عقدك','اطلب من المالك ملحقاً موقّعاً يسمح لك بإنهاء العقد إذا رُفض المكان. الاتفاق على ذلك الآن أسهل من الاتفاق عليه بعد الرفض.'],
  exitAsk=['اطلب شرط الخروج كتابةً','قد توقّع العقد ثم يُرفض المكان. يجب أن يسمح لك العقد بإنهائه واسترداد التأمين إذا لم تتم الموافقة.'],
  owner=['لا تحتاج إلى شريك قطري للعيادات الخارجية','ينطبق ذلك ما دامت المنشأة من دون أسرّة تنويم، وإضافة الأسرّة لاحقاً تغيّر الشرط. تحقق من النشاط التجاري المحدد قبل التسجيل. وتطلب وزارة الصحة العامة نسخة من بطاقة المالك القطرية في المرحلة الأولى، فخطط لذلك إذا كنت تقيم خارج قطر.'],
  hospForeign=['أسرّة التنويم تتطلب شريكاً قطرياً','أمامك خياران: إدخال شريك قطري بحصة لا تقل عن 51%، أو فتح عيادة أو مركز طبي من دون أسرّة، ويمكن للأجانب امتلاكه.'],
  hospMixed=['يجب ألا تقل حصة الشريك القطري عن 51%','ينطبق ذلك على أي منشأة فيها أسرّة تنويم. تأكد من أن الحصص في عقد الشراكة تطابق ذلك قبل توقيع عقد الإيجار.'],
  gp=['قد لا يُقبل الطبيب العام','الشرط المنشور لتعيين مدير طبي جديد هو ترخيص أخصائي وشهادة في الطب. ابحث عن أخصائي، أو احصل على رد الوزارة كتابةً.'],
  other=['تحقق من المدير الطبي مع الوزارة','الشرط المنشور هو ترخيص أخصائي وشهادة في الطب. اسأل الوزارة عمّن تقبله لنوع منشأتك قبل أن تحدد هذا الشخص.'],
  none=['ابدأ البحث عن المدير الطبي','تحتاج إلى طبيب لديه ترخيص أخصائي وشهادة في الطب. وإذا وظفته من الخارج، فقد يستغرق الترخيص أشهراً وأنت تدفع الإيجار.'],
  pharmacist=['ابحث عن الصيدلي مبكراً','تتطلب المرحلة الأخيرة ترخيص الصيدلي. وإذا وظفته من الخارج، فقد يستغرق الترخيص أشهراً وأنت تدفع الإيجار.'],
  oldClinic=['الترخيص القديم لا ينتقل إليك','قد يوفر عليك المكان الذي كان عيادة بعض أعمال التجهيز، لكنك تحتاج إلى موافقة خاصة بك. اسأل لماذا أُغلقت العيادة السابقة.'],
  villa=['الفيلا تحتاج إلى عناية إضافية','يجب أن تشمل موافقة الاستخدام الصحي تلك الفيلا، وأن يجتاز المخطط متطلبات وزارة الصحة العامة والدفاع المدني.'],
  xray=['الأشعة لها أوراق خاصة','إذا كنت ستستخدم أجهزة إشعاعية، فستطلب الوزارة ترخيصاً إشعاعياً. وتحتاج الغرفة إلى حماية، فأدرجها في المخطط.'],
  drawings=['انتظر اعتماد المخططات قبل التجهيز','منذ أبريل 2026 يمكن تقديم مخططات المنشآت الصحية عبر نظام رخص البناء في وزارة البلدية، بعد صدور خطاب الموافقة المبدئية من وزارة الصحة العامة. لا تبدأ التجهيز قبل ذلك.']),
 end=dict(
  owner=['اختر شكل الملكية المناسب أولاً','أخبرنا هل لديك شريك قطري، وسنشرح لك مسار الصيدلية وما يمكنك امتلاكه من دون شريك.','اسأل عن خياراتك'],
  hosp=['اختر شكل الملكية المناسب أولاً','أخبرنا بالخدمات التي تريد تقديمها وهل تحتاج فعلاً إلى أسرّة، وسنشرح لك المسارين.','اسأل عن خياراتك'],
  stop=['اطلب فحص المكان قبل التوقيع','أرسل لنا الموقع والمخطط وأوراق المالك، وسنخبرك هل تعالج المشكلة أم تبحث عن مكان آخر.','اطلب فحص مكانك'],
  fix=['اطلب فحص المكان قبل التوقيع','أرسل لنا الموقع والمخطط وأوراق المالك، وسنراجعها معاً ونخبرك بما ينقصك.','اطلب فحص مكانك'],
  signed=['اطلب مراجعة ملفك الآن','أرسل لنا العقد الموقّع والمخطط وأوراق المالك، وسنخبرك بما تعالجه أولاً.','اطلب مراجعة ملفك'],
  look=['اطلب فحص المكان قبل الدفع','عندما تجد مكاناً، أرسل لنا الموقع والمخطط، وسنراجعه قبل أن تدفع التأمين.','أرسل متطلباتك'],
  clear=['اطلب مراجعة أوراقك','أرسل لنا العقد والمخطط وأوراق المالك، وسنبحث عمّا لا تكشفه هذه الأسئلة.','اطلب مراجعة أوراقك']),
 msg=dict(t='أرسل هذه الرسالة إلى المالك',tSigned='أرسل هذه الرسالة إلى المالك اليوم',p='تطلب الرسالة ما ينقصك فقط بحسب إجاباتك.',copy='انسخ الرسالة',ar='اعرضها بالعربية',en='اعرضها بالإنجليزية',done='تم النسخ',fail='حدد النص وانسخه',law='شرط الخروج نقطة بداية. اطلب من محامٍ مراجعة العقد النهائي.'),
 rent=dict(t='كم قد يكلفك الانتظار؟',p='يستغرق عمل الوزارة نفسه نحو 39 يوماً للملف المكتمل. ويضيف التجهيز والأجهزة وتراخيص العاملين عادةً عدة أشهر.',l='الإيجار الشهري بالريال القطري',r='إيجار 3 أشهر هو {a} ريال، وإيجار 6 أشهر هو {b} ريال، قبل أن تستقبل أول مريض.'),
 note='يعتمد هذا الفحص على إجاباتك وعلى القواعد المنشورة، وليس موافقة. القرار النهائي لدى وزارة الصحة العامة والبلدية والدفاع المدني.',
 wa=dict(hi='مرحباً ميم، استخدمت فحص إيجار العيادة.',owner='أريد فتح صيدلية وأحتاج إلى استشارة بشأن الملكية.',hosp='أريد فتح مستشفى وأحتاج إلى استشارة بشأن الملكية.',stop='تقول النتيجة ألا أوقّع الآن.',fix='لدي نقاط يجب معالجتها قبل التوقيع.',signed='وقّعت العقد وأحتاج إلى مساعدة.',look='أبحث عن مكان.',clear='أريد مراجعة أوراقي.',area='المنطقة أو الموقع:'))
for l in S:  # pharmacies have a different official time, so keep the clinic figure out of their text
    S[l]['rent']['pp']={'en':'MOPH’s own work takes about 6 days for a pharmacy file. Fit-out, stock and the pharmacist’s license usually add months.','ar':'يستغرق عمل الوزارة نفسه نحو 6 أيام لملف الصيدلية. ويضيف التجهيز والمخزون وترخيص الصيدلي عادةً عدة أشهر.'}[l]
    S[l]['rent']['rp']={'en':'3 months of rent is QAR {a}. 6 months is QAR {b}. That is before your first sale.','ar':'إيجار 3 أشهر هو {a} ريال، وإيجار 6 أشهر هو {b} ريال، قبل أول عملية بيع.'}[l]
M=dict(en=dict(signed='Hello, I need your help with the property I rented for a {t}. I need these points for the license file:',open='Hello, I am interested in your property for a {t}. Before we go further, please help me with these points:',types=dict(clinic='specialist clinic',center='general medical center',hosp='hospital',dental='dental clinic',physio='physiotherapy center',lab='laboratory or imaging center',pharm='pharmacy'),
  use='Please send a copy of the municipality approval that allows healthcare use of this building.',deed='Please send the title deed and the land ownership papers.',old='Was there a clinic here before? If so, why did it close?',door='Does the unit have its own door to the street, with no opening into a home or another shop?',
  change='Please confirm in writing which changes I can make to walls, plumbing and electricity.',exit='Please add this to the lease: “If the Ministry of Public Health, the municipality or Civil Defence refuses this property for use as a {t}, the tenant may end the lease without penalty, and the landlord will return the deposit and any rent paid for the unused period.”',close='Thank you.'),
 ar=dict(signed='السلام عليكم، أحتاج إلى مساعدتكم بخصوص العقار الذي استأجرته لافتتاح {t}. أحتاج إلى هذه النقاط لملف الترخيص:',open='السلام عليكم، أنا مهتم بعقاركم لافتتاح {t}. قبل أن نكمل، أرجو مساعدتي في النقاط التالية:',types=dict(clinic='عيادة تخصصية',center='مركز طبي عام',hosp='مستشفى',dental='عيادة أسنان',physio='مركز علاج طبيعي',lab='مختبر أو مركز أشعة',pharm='صيدلية'),
  use='أرجو إرسال نسخة من موافقة البلدية التي تسمح باستخدام هذا المبنى للرعاية الصحية.',deed='أرجو إرسال سند الملكية وأوراق ملكية الأرض.',old='هل كانت هنا عيادة من قبل؟ وإن كانت، فلماذا أُغلقت؟',door='هل للوحدة باب مستقل على الشارع، من دون اتصال بمنزل أو محل آخر؟',
  change='أرجو تأكيد التعديلات المسموح بها في الجدران والسباكة والكهرباء كتابةً.',exit='أرجو إضافة هذا الشرط إلى العقد: «إذا رفضت وزارة الصحة العامة أو البلدية أو الدفاع المدني استخدام العقار بصفته {t}، يحق للمستأجر إنهاء العقد من دون غرامة، ويعيد المؤجر التأمين وأي إيجار مدفوع عن المدة غير المستخدمة».',close='شكراً لكم.'))
FAC='https://www.sharek.gov.qa/en/articles/ministry-of-public-health/issuance-of-a-healthcare-facility-license/679b21c322938a05a01e557d'
PH='https://www.sharek.gov.qa/en/articles/ministry-of-public-health/issuance-of-license-for-a-pharmaceutical-establishment/679b43736798e422f45ac679'
QNA='https://qna.org.qa/en/news/news-details?id=ministry-of-public-health-integrates-health-facility-licensing-with-ministry-of-municipality&amp;date=14/04/2026'
H=dict(en=('Can You Open a Clinic Here?','Check the space before you sign the lease or pay a deposit. It takes about 2 minutes.',f'''<h2>When Does MOPH Ask for Your Lease?</h2>
    <table><thead><tr><th scope="col">Step</th><th scope="col">Clinic</th><th scope="col">Pharmacy</th></tr></thead><tbody>
      <tr><th scope="row">First</th><td>Lease, title deed, land ownership papers and municipality approval</td><td>Application form and the owner’s ID</td></tr>
      <tr><th scope="row">Second</th><td>Floor plans and good conduct certificate</td><td>Lease, site plan and good conduct certificate</td></tr>
      <tr><th scope="row">Last</th><td>Civil Defence, security system, staff licenses, equipment and price approvals</td><td>Pharmacist’s license, Civil Defence and waste contract</td></tr>
    </tbody></table>
    <p class="small">Sources: <a href="{FAC}" target="_blank" rel="noopener">clinic license service</a>, <a href="{PH}" target="_blank" rel="noopener">pharmacy license service</a> and <a href="{QNA}" target="_blank" rel="noopener">the April 2026 change to clinic drawings</a>.</p>
    <h2>Common Questions</h2>
    <details><summary>Do I need a Qatari partner to open a clinic?</summary><p>Not for outpatient care, such as a dermatology, dental or orthopedic clinic, or a general medical center without beds. A hospital with inpatient beds needs a Qatari partner with at least 51%. A pharmacy also needs a Qatari partner.</p></details>
    <details><summary>Can I open a clinic in a villa in Qatar?</summary><p>Possibly. The municipality must allow healthcare use for that villa, and the plan has to pass MOPH and Civil Defence.</p></details>
    <details><summary>Does the last clinic’s license pass to me?</summary><p>No. You need your own approval, even if the rooms are ready. Read <a href="https://meembusiness.com/buying-a-clinic-in-qatar/">what changes when you buy a clinic</a>.</p></details>
    <details><summary>Can I start the fit-out while I wait?</summary><p>It is a risk. Clinic drawings are reviewed after MOPH’s first approval letter, and changes would be at your cost.</p></details>'''),
 ar=('هل يمكنك فتح عيادة هنا؟','افحص المكان قبل توقيع العقد أو دفع التأمين. يستغرق ذلك نحو دقيقتين.',f'''<h2>متى تطلب وزارة الصحة العامة عقد الإيجار؟</h2>
    <table><thead><tr><th scope="col">المرحلة</th><th scope="col">العيادة</th><th scope="col">الصيدلية</th></tr></thead><tbody>
      <tr><th scope="row">الأولى</th><td>عقد الإيجار وسند الملكية وأوراق الأرض وموافقة البلدية</td><td>نموذج التسجيل وبطاقة المالك</td></tr>
      <tr><th scope="row">الثانية</th><td>المخططات وشهادة حسن السيرة والسلوك</td><td>عقد الإيجار ومخطط الموقع وشهادة حسن السيرة والسلوك</td></tr>
      <tr><th scope="row">الأخيرة</th><td>الدفاع المدني والنظام الأمني وتراخيص العاملين واعتماد الأجهزة والأسعار</td><td>ترخيص الصيدلي والدفاع المدني وعقد النفايات</td></tr>
    </tbody></table>
    <p class="small">المصادر: <a href="{FAC}" target="_blank" rel="noopener">خدمة ترخيص المنشآت الصحية</a>، و<a href="{PH}" target="_blank" rel="noopener">خدمة ترخيص الصيدليات</a>، و<a href="{QNA}" target="_blank" rel="noopener">تغيير تقديم المخططات في أبريل 2026</a> (بالإنجليزية).</p>
    <h2>أسئلة شائعة</h2>
    <details><summary>هل أحتاج إلى شريك قطري لفتح عيادة؟</summary><p>لا تحتاج إليه في العيادات الخارجية، مثل عيادات الجلدية والأسنان والعظام، أو المركز الطبي العام من دون أسرّة. أما المستشفى بأسرّة تنويم فيحتاج إلى شريك قطري بحصة لا تقل عن 51%، وتحتاج الصيدلية أيضاً إلى شريك قطري.</p></details>
    <details><summary>هل يمكنني فتح عيادة في فيلا في قطر؟</summary><p>ربما. يجب أن تسمح البلدية بالاستخدام الصحي لتلك الفيلا، وأن يجتاز المخطط متطلبات وزارة الصحة العامة والدفاع المدني.</p></details>
    <details><summary>هل ينتقل إليّ ترخيص العيادة السابقة؟</summary><p>لا. تحتاج إلى موافقة خاصة بك حتى لو كانت الغرف جاهزة. اقرأ <a href="https://meembusiness.com/ar/buying-a-clinic-in-qatar/">ما الذي يتغير عند شراء عيادة</a>.</p></details>
    <details><summary>هل يمكنني بدء التجهيز أثناء الانتظار؟</summary><p>في ذلك مخاطرة. تُراجع المخططات بعد خطاب الموافقة المبدئية من الوزارة، وستتحمل أنت تكلفة أي تعديل.</p></details>'''))
