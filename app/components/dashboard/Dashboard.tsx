"use client";

import { ArrowRight, BarChart3, Bell, BookOpen, CalendarDays, ClipboardCheck, ExternalLink, GraduationCap, Lightbulb, Plus, Sparkles, UsersRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AppView } from "../navigation/AppNavigation";
import type { ResourceSection } from "../../modules/resource-center/ResourceCenterModule";
import type { PedagogicalRecord } from "../../core/pedagogical-record";
import { boundRecord, sameDailyLesson, istanbulDay, todaySlots, type TeachingSlot, type TeachingTimetable } from "../../core/teaching-timetable";
import { getCurriculumContext, type CurriculumContext } from "../../data/curriculum-runtime";
import { classCourseCatalog, classCourseName, classProductsAvailable } from "../../core/class-course-catalog";
import { getAnnualPlanContext } from "../../modules/annual-plan/annual-only-curricula";
import { annualRows, annualRowForDate } from "../../modules/annual-plan/annual-plan-rows";
import type { Grade } from "../../data/curriculum";
import { TimetableDialog } from "./TimetableDialog";
import { HeaderArt, type Daypart } from "./HeaderArt";

function currentWelcome(now:Date){
  const hour=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Istanbul",hour:"2-digit",hourCycle:"h23"}).format(now));
  return { date:new Intl.DateTimeFormat("tr-TR",{timeZone:"Europe/Istanbul",day:"numeric",month:"long",year:"numeric",weekday:"long"}).format(now), greeting:hour<12?"Günaydın":hour<18?"İyi günler":"İyi akşamlar", daypart:(hour<12?"morning":hour<18?"day":"evening") as Daypart };
}
const paths:{view:AppView;title:string;text:string;chips:string[];Icon:typeof BookOpen;tone:string;auth?:boolean}[]=[
  {view:"studio",title:"Ders Tasarım Stüdyosu",text:"Müfredattan 80 dakikalık ders akışı üret, öğretmen incelemesiyle onayla.",chips:["Müfredat bağlamı","Öğretmen incelemesi"],Icon:Sparkles,tone:"indigo"},
  {view:"annual",title:"Yıllık Plan",text:"Üniteleri ve haftaları görerek yıllık planını aç, bugünkü derse bağla.",chips:["Ünite","Hafta"],Icon:CalendarDays,tone:"coral"},
  {view:"exam",title:"Sınav",text:"Öğrenme çıktılarına bağlı, A ve B kitapçıklı sınav oluştur.",chips:["A/B kitapçık","Cevap anahtarı"],Icon:ClipboardCheck,tone:"sky"},
  {view:"analysis",title:"Sınav Analizi",text:"Sınav sonuçlarını çıktı ve düzey bazında çözümle.",chips:["Çıktı bazlı"],Icon:BarChart3,tone:"sun",auth:true},
  {view:"classes",title:"Sınıf ve Şubeler",text:"Sınıflarını ve şubelerini tek yerden yönet.",chips:["Şubeler","Listeler"],Icon:GraduationCap,tone:"indigo",auth:true},
  {view:"meeting",title:"Zümre",text:"Zümre tutanak taslağını hazırla.",chips:["Tutanak"],Icon:UsersRound,tone:"coral"},
  {view:"resources",title:"Kaynak Merkezi",text:"Müfredat ve kaynak dosyalarına tek yerden ulaş.",chips:["Müfredat"],Icon:BookOpen,tone:"sky"},
  {view:"thought-experiments",title:"Düşünce Deneyleri",text:"Derste tartışmayı başlatacak düşünce deneyleri.",chips:["Ders içi etkinlik"],Icon:Lightbulb,tone:"sun"},
];
const steps:[string,string][]=[["Programını ekle","Haftalık derslerin günün akışında görünsün."],["Yıllık planı aç","Üniteyi ve haftayı yıllık plandan seç."],["Dersi tasarla","Öğrenme çıktısına bağlı ders akışını hazırla."],["Öğrenmeyi değerlendir","Biçimlendirici değerlendirmede öğrenme kanıtlarını izle; sınav sonuçlarını çözümle."]];
const faqs:[string,string][]=[
  ["Üye olmadan neler kullanılır?","Planlama ve içerik modülleri üyeliksiz kullanılabilir. Kalıcı kayıt, sınıf yönetimi ve öğrenci işlemleri için giriş gerekir."],
  ["Ünite ve çıktılar nereden geliyor?","Ünite ve öğrenme çıktıları seçilen resmî öğretim programı paketinden alınır; öğretmen zenginleştirmesi ayrıca belirtilir."],
  ["Sınavda A ve B kitapçığı nasıl işler?","B kitapçığında çıktı, bileşen, tür, düzey ve puan korunur; sorular eşdeğer ama farklı (paralel) olacak şekilde hazırlanır."],
];
const tools:[AppView,string,typeof BookOpen][]=[["annual","Yıllık Plan",CalendarDays],["exam","Sınav",ClipboardCheck],["resources","Kaynak Merkezi",BookOpen]];

export function Dashboard({onOpen,onOpenAnnual,academicYear,teacherDisplayName,isAuthenticated,timetable,ready,storageMessage,onSaveTimetable,onDownloadProgramBackup,subjects,curriculum,currentRecord,onOpenLesson,onContinue,onNewDesign}: {
  onOpen:(view:AppView,resourceSection?:ResourceSection)=>void;
  onOpenAnnual:(slot:TeachingSlot)=>void;
  academicYear:string;
  teacherDisplayName:string;
  isAuthenticated:boolean;
  timetable:TeachingTimetable;
  ready:boolean;
  storageMessage:string;
  onDownloadProgramBackup:()=>void;
  onSaveTimetable:(next:TeachingTimetable)=>Promise<boolean>;
  subjects:{code:string;name:string}[];
  curriculum:CurriculumContext;
  currentRecord:PedagogicalRecord|null;
  onOpenLesson:(slot:TeachingSlot,date:string,record:PedagogicalRecord|null)=>void;
  onContinue:(record:PedagogicalRecord)=>void;
  onNewDesign:()=>void;
}){
  const [now,setNow]=useState<Date|null>(null);
  const [records,setRecords]=useState<PedagogicalRecord[]>([]);
  const [recordState,setRecordState]=useState<"loading"|"ready"|"error">(isAuthenticated?"loading":"ready");
  const [retry,setRetry]=useState(0);
  const [notifications,setNotifications]=useState(false);
  const [oneOff,setOneOff]=useState(false);
  const dialogRef=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const refresh=()=>setNow(new Date());refresh();
    const timer=window.setInterval(refresh,30_000);window.addEventListener("focus",refresh);
    return()=>{window.clearInterval(timer);window.removeEventListener("focus",refresh);};
  },[]);
  useEffect(()=>{
    if(!isAuthenticated)return;
    const controller=new AbortController();
    void fetch("/api/pedagogical-records",{signal:controller.signal,cache:"no-store"}).then(async response=>{
      const payload=await response.json() as {records?:PedagogicalRecord[]};
      if(!response.ok||!Array.isArray(payload.records))throw Error("Kayıtlar açılamadı.");
      if(!controller.signal.aborted){setRecords(payload.records);setRecordState("ready");}
    }).catch(()=>{if(!controller.signal.aborted)setRecordState("error");});
    return()=>controller.abort();
  },[isAuthenticated,retry]);
  const schedulingSubjects=[...classCourseCatalog];
  const allRecords=[...(currentRecord?[currentRecord]:[]),...records.filter(record=>!(currentRecord&&record.recordId===currentRecord.recordId&&record.revision===currentRecord.revision))];
  const usableRecords=allRecords.filter(record=>record.curriculum.unitCode!=="ANNUAL_PLAN"&&record.status!=="superseded"&&subjects.some(subject=>subject.code===record.curriculum.subjectCode));
  const lastRecord=[...usableRecords].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)||b.revision-a.revision)[0];
  const frameworkRecord=lastRecord&&lastRecord.curriculum.subjectCode===curriculum.subjectCode&&lastRecord.curriculum.datasetVersion===curriculum.datasetVersion?lastRecord:null;
  const frameworkUnit=(frameworkRecord?curriculum.units.find(unit=>unit.code===frameworkRecord.curriculum.unitCode):null)??curriculum.units[0]??null;
  const frameworkOutcome=(frameworkUnit?.outcomes.find(outcome=>outcome.code===frameworkRecord?.curriculum.outcomeCode))??frameworkUnit?.outcomes[0]??null;
  const frameworkLayers=[
    {title:"Öğrenme çıktısı",items:frameworkOutcome?[`${frameworkOutcome.code} · ${frameworkOutcome.description}`]:[]},
    {title:"Süreç bileşenleri",items:frameworkOutcome?.processComponents?.map(component=>`${component.step} ${component.description}`)??[]},
    {title:"Alan becerileri",items:frameworkUnit?.competencyFramework?.fieldSkills??[]},
    {title:"Sosyal-duygusal öğrenme becerileri",items:frameworkUnit?.competencyFramework?.socialEmotionalLearning??[]},
    {title:"Değerler",items:frameworkUnit?.competencyFramework?.values??[]},
    {title:"Okuryazarlık becerileri",items:frameworkUnit?.competencyFramework?.literacy??[]},
  ];
  const date=now?istanbulDay(now).date:"";
  const lessons=now?todaySlots(timetable,now):[];
  const lessonRows=lessons.map(storedSlot=>{
    let annual = null;
    try {
      const context = getAnnualPlanContext(storedSlot.subjectCode,storedSlot.schoolType);
      if (context.supportedGrades.includes(storedSlot.grade as Grade)) annual = annualRowForDate(annualRows(storedSlot.grade as Grade,academicYear,context.units,context.subjectCode,context.datasetVersion),date);
    } catch { /* No unverified curriculum fallback. */ }
    const slot = annual?.kind === "lesson" ? {...storedSlot,unitCode:annual.unitCode,week:annual.unitWeek} : storedSlot;
    let record=boundRecord(timetable,slot.id,date,usableRecords);
    try {if(record && record.curriculum.datasetVersion!==getCurriculumContext(slot.subjectCode,slot.schoolType).datasetVersion)record=null;}catch{record=null;}
    let unitName="Ünite seçilmedi";
    try {unitName=getCurriculumContext(slot.subjectCode,slot.schoolType).units.find(unit=>unit.code===(record?.curriculum.unitCode??slot.unitCode))?.name??unitName;}catch{/* Unsupported stored subjects stay visible for correction. */}
    const canDesign=classProductsAvailable(slot)&&subjects.some(subject=>subject.code===slot.subjectCode);
    if(!canDesign)unitName=classCourseName(slot.subjectCode);
    const binding=timetable.bindings.some(item=>item.slotId===slot.id&&item.date===date);
    return {slot,record,unitName:annual?.unit??unitName,topic:annual?.outcome??"Yıllık plan öğrenme çıktısı bu ders için henüz kullanılamıyor.",annualCanDesign:annual?.kind === "lesson",status:!canDesign?"program":record?.status==="approved"?"ready":record?"draft":binding?(recordState==="loading"?"loading":"unverified"):"missing"};
  });
  const pending=lessonRows.filter(row=>row.status!=="ready"&&row.status!=="program"&&row.annualCanDesign).filter((row,index,rows)=>!rows.slice(0,index).some(previous=>sameDailyLesson(previous.slot,row.slot,date)));
  const attention=recordState==="loading"?[]:pending.slice(0,3);
  const welcome=now?currentWelcome(now):null;
  function openProgram(single=false){setOneOff(single);dialogRef.current?.showModal();}
  const recordTitle=(record:PedagogicalRecord)=>{
    try{return getCurriculumContext(record.curriculum.subjectCode).units.find(unit=>unit.code===record.curriculum.unitCode)?.name??record.curriculum.unitCode;}catch{return record.curriculum.unitCode;}
  };
  return <div className="dashboard today-dashboard" id="top">
    <header className="today-header has-art" data-daypart={welcome?.daypart??"day"}><HeaderArt daypart={welcome?.daypart??"day"}/><div><span className="today-eyebrow">{welcome?.date.toLocaleUpperCase("tr-TR")??"BUGÜN"}</span><h1>{welcome?`${welcome.greeting}${teacherDisplayName.trim()?`, ${teacherDisplayName.trim()}`:""}.`:"Öğretmen çalışma alanı"}</h1><p>{!ready||!now?"Günün hazırlanıyor…":!timetable.slots.length?"Ders programını ekleyerek güne başla.":recordState==="loading"?`Bugün ${lessons.length} dersin var. Plan kayıtları kontrol ediliyor…`:`Bugün ${lessons.length} dersin var, ${pending.length} dersin hazırlık bekliyor.`}</p><div className="today-hero-actions"><button className="today-button gold" onClick={onNewDesign}><Sparkles size={16}/>Yeni ders tasarımı</button><button className="today-button outline" onClick={()=>onOpen("annual")}>Yıllık planı aç</button></div></div><div className="today-notifications"><button className="today-icon-button" aria-label={attention.length?`${attention.length} ders hazırlık bekliyor`:"Bildirimler"} aria-expanded={notifications} aria-controls="today-notifications" onClick={()=>setNotifications(!notifications)}><Bell size={21}/>{attention.length>0&&<span className="today-badge">{pending.length}</span>}</button>{notifications&&<div id="today-notifications" className="today-notification-menu"><strong>Bildirimler</strong><p>{recordState==="error"?"Plan kayıtları doğrulanamadı.":pending.length?`${pending.length} ders için plan hazırlığı bekliyor. Ayrıntılar aşağıda.`:"Yeni bildirim yok."}</p></div>}</div></header>
    <ul className="today-stats" aria-label="Bugünün özeti"><li><strong>{ready&&now?lessons.length:"–"}</strong><span>Bugünkü ders</span></li><li><strong>{ready&&now&&recordState!=="loading"?pending.length:"–"}</strong><span>Hazırlık bekleyen</span></li><li><strong>{ready&&now?lessonRows.filter(row=>row.status==="ready").length:"–"}</strong><span>Onaylı plan</span></li></ul>
    {recordState==="error"&&<div className="today-message" role="alert"><span>Plan kayıtları açılamadı. Bağlı planların durumu doğrulanamadı.</span><button className="today-button outline" onClick={()=>{setRecordState("loading");setRetry(retry+1);}}>Yeniden dene</button></div>}
    <div className="today-columns">
      <section className="today-card today-attention" aria-labelledby="today-attention-title"><h2 id="today-attention-title">Dikkat gerektirenler</h2>{recordState==="loading"?<p role="status">Plan durumları kontrol ediliyor…</p>:attention.length?<ul>{attention.map(({slot,record,status})=><li key={slot.id} className={status==="missing"?"warning":""}><button onClick={()=>onOpenLesson(slot,date,record)}><strong>{status==="draft"?"Ders tasarımını tamamla":status==="unverified"?"Plan bağlantısını kontrol et":"Günlük planı hazırla"}</strong><span>{slot.time} · {slot.grade}/{slot.branch} · {classCourseName(slot.subjectCode)}</span><ArrowRight size={18}/></button></li>)}</ul>:<div className="today-attention-empty"><Sparkles size={25}/><p>{recordState==="error"?"Kayıtlar doğrulandığında bekleyen dersler burada görünecek.":!timetable.slots.length?"Programını eklediğinde hazırlık bekleyen dersleri burada göreceksin.":"Bugün için bekleyen ders hazırlığı görünmüyor."}</p></div>}{pending.length>3&&<p className="today-attention-note">Diğer {pending.length-3} ders, bugünün dersleri listesinde.</p>}</section>
      <section className="today-card today-lessons" aria-labelledby="today-lessons-title"><header><h2 id="today-lessons-title">Bugünün dersleri</h2><div className="today-card-actions"><button className="today-button" disabled={!ready||!now||!schedulingSubjects.length} onClick={()=>openProgram()}><Plus size={16}/>{timetable.slots.length?"Haftalık program":"Ders programı ekle"}</button><button className="today-text-button" onClick={()=>onOpen("daily")}>Günlük Plan →</button></div></header>
      {!ready||!now?<p role="status">Ders programı yükleniyor…</p>:!timetable.slots.length?<div className="today-empty"><CalendarDays size={38}/><h3>Günün burada başlasın.</h3><p>Haftalık derslerini ekle; günün ve saatlerin burada görünsün. Desteklenen derslerin günlük planını buradan açabilirsin.</p><button className="today-button" onClick={()=>openProgram()}>Ders programını ekle</button></div>:!lessons.length?<div className="today-empty"><CalendarDays size={34}/><h3>Bugün programında ders yok.</h3><p>Haftalık programını düzenleyebilir veya yalnızca bugün için bir ders ekleyebilirsin.</p></div>:<ol className="today-lesson-list">{lessonRows.map(({slot,record,unitName,topic,annualCanDesign,status})=><li key={slot.id}><time>{slot.time}</time><div className="today-lesson-copy"><strong>{slot.grade}/{slot.branch} · {unitName}</strong><span className="today-annual-topic">{topic}</span><span>{classCourseName(slot.subjectCode)} · {status==="program"?(annualCanDesign?`${slot.week}. ünite haftası`:"Ders programı"):record?.curriculum.outcomeCode??(slot.unitCode?`${slot.week}. hafta`:"Öğrenme çıktısı seçilecek")}</span><small>{status==="program"?annualCanDesign?"Yıllık plana göre öğrenme çıktısı · Günlük plan henüz kullanılamıyor":"Bu sınıf ve okul türünde yıllık plan kapsamı bulunmuyor":status==="ready"?"Öğretmen onaylı plan":status==="draft"?(record?.status==="in_review"?"Öğretmen incelemesi bekliyor":"Ders tasarımı yarım"):status==="loading"?"Kayıt kontrol ediliyor…":status==="unverified"?"Bağlı kayıt doğrulanamadı":"Plan yok"}</small></div><button className={`today-button ${status==="ready"?"success":status==="draft"?"gold":"outline"}`} disabled={status==="loading"||(status!=="program"&&!annualCanDesign&&!record)} onClick={()=>status==="program"?(annualCanDesign?onOpenAnnual(slot):openProgram()):onOpenLesson(slot,date,record)}>{status==="program"?(annualCanDesign?"Yıllık plan":"Düzenle"):status==="ready"?"Hazır →":status==="draft"?"Tamamla":status==="loading"?"Kontrol ediliyor":status==="unverified"?"Kontrol et":"Günlük plan hazırla"}</button></li>)}</ol>}
      {ready&&now&&schedulingSubjects.length>0&&<button className="today-add-lesson" onClick={()=>openProgram(true)}>Programında olmayan bir ders mi var? <strong>Ders ekle</strong></button>}
      </section>

    </div>
    <section className="today-studio"><div><span className="today-eyebrow">DERS TASARIM STÜDYOSU</span><h2>Müfredattan 80 dakikalık akış üret.</h2><p>{lastRecord?`Son çalışma: ${lastRecord.curriculum.grade}. sınıf · ${recordTitle(lastRecord)} · ${lastRecord.lessonContext.week}. hafta`:"Bir ünite ve öğrenme çıktısı seçerek ilk ders tasarımını hazırla."}</p></div><div className="today-studio-actions"><button className="today-button gold" onClick={onNewDesign}>Yeni ders tasarımı</button>{lastRecord&&<button className="today-button outline" onClick={()=>onContinue(lastRecord)}>Devam et</button>}</div></section>
    <section className="today-tools" aria-labelledby="today-tools-title"><h2 id="today-tools-title">Diğer araçlar</h2><div>{tools.map(([key,title,Icon])=><button key={key} onClick={()=>onOpen(key,key==="resources"?"curriculum":undefined)}><Icon size={19}/>{title}<ArrowRight size={16}/></button>)}<a href="https://felsefe-odev-takibi.aytigin.chatgpt.site" target="_blank" rel="noopener noreferrer"><BookOpen size={19}/>Ödev ve Değerlendirme <ExternalLink size={16}/><span className="sr-only"> (yeni sekmede)</span></a></div></section>
    <section className="today-paths" aria-labelledby="today-paths-title"><div className="today-section-head"><span className="today-eyebrow">ÇALIŞMA ALANI</span><h2 id="today-paths-title">Bugün hangisiyle başlayalım?</h2><p>Planlamadan ölçmeye, dersin her aşaması için bir yol.</p></div><div className="today-path-grid">{paths.filter(path=>isAuthenticated||!path.auth).map(({view,title,text,chips,Icon,tone})=><button key={view} className={`today-path ${tone}`} onClick={()=>onOpen(view,view==="resources"?"curriculum":undefined)}><span className="today-path-icon"><Icon size={26}/></span><strong>{title}</strong><span className="today-path-text">{text}</span><span className="today-path-chips">{chips.map(chip=><i key={chip}>{chip}</i>)}</span><span className="today-path-go">Aç <ArrowRight size={16}/></span></button>)}</div></section>
    <section className="today-tymm" aria-labelledby="today-tymm-title">
      <div className="today-section-head"><span className="today-eyebrow">TÜRKİYE YÜZYILI MAARİF MODELİ · 2026</span><h2 id="today-tymm-title">Ders tasarımının TYMM çerçevesi</h2>
        <p>{frameworkUnit?(frameworkRecord?`Son plan: ${curriculum.subjectName} · ${frameworkUnit.name}`:`Programdan örnek: ${curriculum.subjectName} · ${frameworkUnit.name}`):"Seçili ders için doğrulanmış ünite verisi bulunmuyor."}</p>
      </div>
      <div className="today-tymm-grid">{frameworkLayers.map((layer,index)=><article className="today-tymm-card" key={layer.title}>
        <span className="today-tymm-index">{String(index+1).padStart(2,"0")}</span><h3>{layer.title}</h3>
        {layer.items.length?<ul>{layer.items.map((item,itemIndex)=><li key={`${layer.title}-${itemIndex}`}>{item}</li>)}</ul>:<p className="today-tymm-empty">Bu ünite için program paketinde kayıtlı veri bulunmuyor.</p>}
      </article>)}</div>
    </section>
    <section className="today-steps" aria-labelledby="today-steps-title"><div className="today-section-head"><span className="today-eyebrow">BAŞLANGIÇ</span><h2 id="today-steps-title">İlk dersten değerlendirmeye dört adım</h2></div><ol>{steps.map(([title,text],index)=><li key={title}><span className="today-step-no">{index+1}</span><strong>{title}</strong><p>{text}</p></li>)}</ol></section>
    <section className="today-faq" aria-labelledby="today-faq-title"><div className="today-section-head"><span className="today-eyebrow">SIK SORULANLAR</span><h2 id="today-faq-title">Kısa cevaplar</h2></div><div>{faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    <section className="today-footer" aria-label="Alt bilgi"><div><strong>FOPOS</strong><p>Türkiye Yüzyılı Maarif Modeli ile uyumlu öğretmen çalışma alanı.</p></div><nav aria-label="Hızlı bağlantılar"><button className="today-text-button" onClick={()=>onOpen("annual")}>Yıllık Plan</button><button className="today-text-button" onClick={()=>onOpen("exam")}>Sınav</button><button className="today-text-button" onClick={()=>onOpen("resources","curriculum")}>Kaynak Merkezi</button></nav></section>
    {storageMessage&&<p className="today-message today-storage-note" role="alert">{storageMessage} <button className="today-text-button" onClick={onDownloadProgramBackup}>Cihaz yedeğini indir</button></p>}
    {now&&schedulingSubjects.length>0&&<TimetableDialog dialogRef={dialogRef} timetable={timetable} onSave={onSaveTimetable} subjects={schedulingSubjects} date={date} oneOff={oneOff}/>}
  </div>;
}
