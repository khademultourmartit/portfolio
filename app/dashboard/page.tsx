"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isLoggedIn, logout, fileToBase64 } from "@/lib/research-store";
import type { ResearchItem, ProjectItem, PublicationItem, SkillGroup, GalleryItem } from "@/lib/research-store";
import { useData } from "@/lib/DataContext";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ScienceIcon from "@mui/icons-material/Science";
import PersonIcon from "@mui/icons-material/Person";
import FolderIcon from "@mui/icons-material/Folder";
import SchoolIcon from "@mui/icons-material/School";
import PhotoIcon from "@mui/icons-material/Photo";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import PaletteIcon from "@mui/icons-material/Palette";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ArticleIcon from "@mui/icons-material/Article";

type Tab = "overview"|"home"|"research"|"projects"|"skills"|"publications"|"gallery"|"contact"|"theme";

const TABS = [
  { id:"overview" as Tab, label:"Overview", icon:<DashboardIcon sx={{fontSize:20}}/> },
  { id:"home" as Tab, label:"Home & About", icon:<PersonIcon sx={{fontSize:20}}/> },
  { id:"research" as Tab, label:"Research", icon:<ScienceIcon sx={{fontSize:20}}/> },
  { id:"projects" as Tab, label:"Projects", icon:<FolderIcon sx={{fontSize:20}}/> },
  { id:"skills" as Tab, label:"Skills", icon:<SchoolIcon sx={{fontSize:20}}/> },
  { id:"publications" as Tab, label:"Publications", icon:<ArticleIcon sx={{fontSize:20}}/> },
  { id:"gallery" as Tab, label:"Gallery", icon:<PhotoIcon sx={{fontSize:20}}/> },
  { id:"contact" as Tab, label:"Contact", icon:<ContactMailIcon sx={{fontSize:20}}/> },
  { id:"theme" as Tab, label:"Theme", icon:<PaletteIcon sx={{fontSize:20}}/> },
];

const inp:React.CSSProperties = {padding:"11px 16px",borderRadius:10,border:"2px solid #E5E7EB",fontSize:15,fontFamily:"inherit",outline:"none",width:"100%"};
const lbl:React.CSSProperties = {fontSize:13,fontWeight:600,color:"#444",display:"block",marginBottom:6};
const card:React.CSSProperties = {background:"white",borderRadius:20,padding:"26px 28px",boxShadow:"0 4px 12px rgba(0,0,0,.05)",marginBottom:20};
const h2s:React.CSSProperties = {fontFamily:"Montserrat",fontSize:20,fontWeight:700,color:"#12355B",marginBottom:18};
const btn = (primary=true):React.CSSProperties => ({padding:"10px 22px",borderRadius:50,border:primary?"none":"2px solid #E5E7EB",background:primary?"#1B5E20":"white",color:primary?"white":"#444",fontWeight:600,cursor:"pointer",fontSize:14,fontFamily:"inherit",display:"flex",alignItems:"center",gap:6});

export default function DashboardPage() {
  const router = useRouter();
  const { data, update } = useData();
  const [tab, setTab] = useState<Tab>("overview");
  const [toast, setToast] = useState("");
  const [authed, setAuthed] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) { router.replace("/login"); } else { setAuthed(true); }
  }, [router]);

  const showToast = (msg:string) => { setToast(msg); setTimeout(()=>setToast(""),2500); };
  const handleLogout = () => { logout(); router.push("/login"); };

  if (!authed) return <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",fontFamily:"Inter"}}>Loading...</div>;

  const sidebarNav = (
    <>
      <div style={{fontFamily:"Montserrat",fontSize:16,fontWeight:800,color:"white",marginBottom:26,paddingLeft:8}}>🌿 Dashboard</div>
      {TABS.map(t=>(
        <button key={t.id} onClick={()=>{setTab(t.id);setMobileNav(false);}}
          style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:10,border:"none",cursor:"pointer",fontFamily:"Inter",fontSize:13,fontWeight:500,textAlign:"left",width:"100%",background:tab===t.id?"rgba(255,255,255,.15)":"transparent",color:tab===t.id?"white":"rgba(255,255,255,.58)",transition:".2s"}}>
          {t.icon} {t.label}
        </button>
      ))}
      <div style={{flex:1}}/>
      <Link href="/" target="_blank" style={{display:"flex",alignItems:"center",gap:8,color:"rgba(255,255,255,.55)",textDecoration:"none",padding:"10px 12px",borderRadius:10,fontSize:13}}>
        <HomeIcon sx={{fontSize:17}}/> View Site
      </Link>
      <button onClick={handleLogout} style={{display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.07)",border:"none",color:"rgba(255,255,255,.6)",padding:"10px 12px",borderRadius:10,cursor:"pointer",fontSize:13,fontFamily:"Inter",width:"100%"}}>
        <LogoutIcon sx={{fontSize:17}}/> Logout
      </button>
    </>
  );

  return (
    <div style={{display:"flex",minHeight:"100vh",fontFamily:"Inter,sans-serif"}}>
      <style>{`
        @media(max-width:768px){
          .db-aside{transform:translateX(-240px)!important;transition:.3s;}
          .db-aside.open{transform:translateX(0)!important;}
          .db-main{margin-left:0!important;padding:70px 18px 32px!important;}
          .db-overlay{display:block!important;}
        }
        .db-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:140;}
      `}</style>

      {/* Mobile topbar */}
      <div style={{display:"none",position:"fixed",top:0,left:0,right:0,height:56,background:"#0f2743",alignItems:"center",justifyContent:"space-between",padding:"0 18px",zIndex:200}} className="db-topbar">
        <span style={{fontFamily:"Montserrat",fontWeight:800,color:"white",fontSize:15}}>🌿 Portfolio</span>
        <button onClick={()=>setMobileNav(v=>!v)} style={{background:"none",border:"none",color:"white",fontSize:22,cursor:"pointer",lineHeight:1}}>☰</button>
      </div>
      <style>{`.db-topbar{display:none;}@media(max-width:768px){.db-topbar{display:flex!important;}}`}</style>

      {/* Sidebar overlay */}
      {mobileNav && <div className="db-overlay" onClick={()=>setMobileNav(false)}/>}

      {/* Sidebar */}
      <aside className={`db-aside${mobileNav?" open":""}`}
        style={{width:240,background:"#0f2743",color:"white",padding:"22px 14px",position:"fixed",top:0,left:0,height:"100vh",display:"flex",flexDirection:"column",gap:3,zIndex:150,overflowY:"auto",transition:".3s"}}>
        {sidebarNav}
      </aside>

      {/* Content */}
      <main className="db-main" style={{marginLeft:240,flex:1,padding:"34px 38px",background:"#F6F7F9",minHeight:"100vh"}}>
        {tab==="overview" && <OverviewTab data={data} setTab={setTab}/>}
        {tab==="home" && <HomeTab data={data} update={update} showToast={showToast}/>}
        {tab==="research" && <ResearchTab data={data} update={update} showToast={showToast}/>}
        {tab==="projects" && <ProjectsTab data={data} update={update} showToast={showToast}/>}
        {tab==="skills" && <SkillsTab data={data} update={update} showToast={showToast}/>}
        {tab==="publications" && <PublicationsTab data={data} update={update} showToast={showToast}/>}
        {tab==="gallery" && <GalleryTab data={data} update={update} showToast={showToast}/>}
        {tab==="contact" && <ContactTab data={data} update={update} showToast={showToast}/>}
        {tab==="theme" && <ThemeTab data={data} update={update} showToast={showToast}/>}
      </main>

      {toast && (
        <div style={{position:"fixed",bottom:28,right:28,background:"#1B5E20",color:"white",padding:"12px 24px",borderRadius:30,fontWeight:600,fontSize:15,zIndex:9999,boxShadow:"0 8px 24px rgba(0,0,0,.2)"}}>
          ✓ {toast}
        </div>
      )}
    </div>
  );
}

// ──────────────────── OVERVIEW ───────────────────────────────────────────────
function OverviewTab({data,setTab}:{data:any;setTab:(t:Tab)=>void}) {
  const stats = [
    {label:"Research",value:data.research.length,icon:"🔬",tab:"research" as Tab},
    {label:"Projects",value:data.projects.length,icon:"📁",tab:"projects" as Tab},
    {label:"Publications",value:data.publications.length,icon:"📄",tab:"publications" as Tab},
    {label:"Gallery",value:data.gallery.length,icon:"🖼️",tab:"gallery" as Tab},
  ];
  return (
    <div>
      <h1 style={{fontFamily:"Montserrat",fontSize:27,fontWeight:800,color:"#12355B",marginBottom:6}}>Welcome back 👋</h1>
      <p style={{color:"#666",marginBottom:28}}>Manage all your portfolio content from here.</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:16,marginBottom:28}}>
        {stats.map(s=>(
          <button key={s.label} onClick={()=>setTab(s.tab)}
            style={{background:"white",borderRadius:16,padding:"20px 18px",boxShadow:"0 4px 12px rgba(0,0,0,.05)",textAlign:"left",border:"none",cursor:"pointer"}}>
            <div style={{fontSize:26,marginBottom:8}}>{s.icon}</div>
            <div style={{fontSize:32,fontWeight:800,color:"#1B5E20",fontFamily:"Montserrat"}}>{s.value}</div>
            <div style={{color:"#666",fontSize:13,marginTop:3}}>{s.label}</div>
          </button>
        ))}
      </div>
      <div style={card}>
        <h2 style={h2s}>Quick Actions</h2>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {[
            {label:"Edit Home",tab:"home" as Tab},{label:"Add Research",tab:"research" as Tab},
            {label:"Edit Contact",tab:"contact" as Tab},{label:"Change Theme",tab:"theme" as Tab},
          ].map(a=>(
            <button key={a.tab} onClick={()=>setTab(a.tab)}
              style={{padding:"10px 20px",borderRadius:50,background:"#F6F7F9",border:"2px solid #E5E7EB",cursor:"pointer",fontWeight:600,fontSize:14}}>
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────── HOME & ABOUT ───────────────────────────────────────────
function HomeTab({data,update,showToast}:any) {
  const [profile, setProfile] = useState({...data.profile});
  const [cv, setCv] = useState({base64:data.cvBase64||"",name:data.cvName||""});
  const imgRef = useRef<HTMLInputElement>(null);
  const cvRef = useRef<HTMLInputElement>(null);

  const save = () => { update({profile,cvBase64:cv.base64,cvName:cv.name}); showToast("Home & About saved!"); };

  const pickImg = async (files:FileList|null) => {
    if (!files?.[0]) return;
    const b64 = await fileToBase64(files[0]);
    setProfile((p:any)=>({...p,profileImage:b64}));
  };
  const pickCv = async (files:FileList|null) => {
    if (!files?.[0]) return;
    const b64 = await fileToBase64(files[0]);
    setCv({base64:b64,name:files[0].name});
  };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Home & About</h1>
        <button onClick={save} style={btn()}><span>💾</span> Save Changes</button>
      </div>

      <div style={card}>
        <h2 style={h2s}>Profile Picture</h2>
        <div style={{display:"flex",gap:24,alignItems:"center",flexWrap:"wrap"}}>
          {profile.profileImage
            ? <img src={profile.profileImage} style={{width:120,height:120,borderRadius:16,objectFit:"cover"}} alt="Profile"/>
            : <div style={{width:120,height:120,borderRadius:16,background:"#e8f5e9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:50}}>👤</div>
          }
          <div>
            <button onClick={()=>imgRef.current?.click()} style={btn()}>
              <CloudUploadIcon sx={{fontSize:18}}/> Upload Photo
            </button>
            {profile.profileImage && (
              <button onClick={()=>setProfile((p:any)=>({...p,profileImage:""}))} style={{...btn(false),marginTop:8,color:"#c62828",borderColor:"#ffcdd2"}}>Remove Photo</button>
            )}
          </div>
          <input ref={imgRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>pickImg(e.target.files)}/>
        </div>
      </div>

      <div style={card}>
        <h2 style={h2s}>Personal Info</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          {[
            {key:"name",label:"Full Name"},{key:"subtitle",label:"Title/Role"},
            {key:"institution",label:"Institution"},{key:"location",label:"Location"},
          ].map(f=>(
            <div key={f.key}>
              <label style={lbl}>{f.label}</label>
              <input value={(profile as any)[f.key]} onChange={e=>setProfile((p:any)=>({...p,[f.key]:e.target.value}))} style={inp}/>
            </div>
          ))}
        </div>
      </div>

      <div style={card}>
        <h2 style={h2s}>Hero Section Bio</h2>
        <label style={lbl}>Short bio shown on homepage</label>
        <textarea value={profile.heroBio} onChange={e=>setProfile((p:any)=>({...p,heroBio:e.target.value}))} rows={3} style={{...inp,resize:"vertical"}}/>
      </div>

      <div style={card}>
        <h2 style={h2s}>About Me Bio</h2>
        <div style={{display:"grid",gap:14}}>
          <div>
            <label style={lbl}>Paragraph 1</label>
            <textarea value={profile.aboutBio} onChange={e=>setProfile((p:any)=>({...p,aboutBio:e.target.value}))} rows={4} style={{...inp,resize:"vertical"}}/>
          </div>
          <div>
            <label style={lbl}>Paragraph 2 (optional)</label>
            <textarea value={profile.aboutBio2} onChange={e=>setProfile((p:any)=>({...p,aboutBio2:e.target.value}))} rows={4} style={{...inp,resize:"vertical"}}/>
          </div>
        </div>
      </div>

      <div style={card}>
        <h2 style={h2s}>Typing Animation Texts</h2>
        <label style={lbl}>One per line (shown in hero typing animation)</label>
        <textarea value={profile.taglines?.join("\n")} onChange={e=>setProfile((p:any)=>({...p,taglines:e.target.value.split("\n").filter(Boolean)}))} rows={4} style={{...inp,resize:"vertical"}}/>
      </div>

      <div style={card}>
        <h2 style={h2s}>CV / Resume</h2>
        <div style={{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
          {cv.base64
            ? <span style={{color:"#1B5E20",fontWeight:600}}>📄 {cv.name}</span>
            : <span style={{color:"#999"}}>No CV uploaded</span>
          }
          <button onClick={()=>cvRef.current?.click()} style={btn()}>
            <CloudUploadIcon sx={{fontSize:18}}/> Upload CV (PDF)
          </button>
          {cv.base64 && <button onClick={()=>setCv({base64:"",name:""})} style={{...btn(false),color:"#c62828",borderColor:"#ffcdd2"}}>Remove</button>}
        </div>
        <input ref={cvRef} type="file" accept=".pdf" style={{display:"none"}} onChange={e=>pickCv(e.target.files)}/>
      </div>
    </div>
  );
}

// ──────────────────── RESEARCH ───────────────────────────────────────────────
type RForm = {id?:string;title:string;description:string;tags:string;date:string;images:{url:string}[]};
const EMPTY_R:RForm = {title:"",description:"",tags:"",date:new Date().toISOString().split("T")[0],images:[]};

function ResearchTab({data,update,showToast}:any) {
  const [form, setForm] = useState<RForm>(EMPTY_R);
  const [showForm, setShowForm] = useState(false);
  const [delId, setDelId] = useState<string|null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const items:ResearchItem[] = data.research;

  const openAdd = () => {setForm(EMPTY_R);setShowForm(true);};
  const openEdit = (item:ResearchItem) => {setForm({id:item.id,title:item.title,description:item.description,tags:item.tags.join(", "),date:item.date,images:item.images});setShowForm(true);};

  const handleFiles = async (files:FileList) => {
    if (!files.length) return;
    setUploading(true);
    const b64s = await Promise.all(Array.from(files).map(f=>fileToBase64(f)));
    setForm(p=>({...p,images:[...p.images,...b64s.map(url=>({url}))]}));
    setUploading(false);
  };

  const save = () => {
    if (!form.title.trim()) return alert("Title required");
    const tags = form.tags.split(",").map(t=>t.trim()).filter(Boolean);
    if (form.id) {
      const updated = items.map(i=>i.id===form.id?{...i,...form,tags,images:form.images}:i);
      update({research:updated});
    } else {
      const newItem:ResearchItem = {id:Date.now().toString(),title:form.title,description:form.description,images:form.images,tags,date:form.date,createdAt:new Date().toISOString()};
      update({research:[newItem,...items]});
    }
    setShowForm(false);
    showToast(form.id?"Research updated!":"Research added!");
  };

  const del = (id:string) => {update({research:items.filter(i=>i.id!==id)});setDelId(null);showToast("Deleted!");};

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Research Items <span style={{fontSize:16,fontWeight:500,color:"#888"}}>({items.length})</span></h1>
        <button onClick={openAdd} style={btn()}><AddIcon sx={{fontSize:18}}/> Add New</button>
      </div>

      {items.length===0 ? (
        <div style={{...card,textAlign:"center",padding:"60px 20px",color:"#888"}}>
          <div style={{fontSize:48,marginBottom:12}}>📂</div><p>No research yet. Click "Add New" to start.</p>
        </div>
      ) : items.map(item=>(
        <div key={item.id} style={{...card,display:"flex",gap:18,alignItems:"flex-start"}}>
          {item.images[0]
            ? <img src={item.images[0].url} style={{width:80,height:80,borderRadius:12,objectFit:"cover",flexShrink:0}} alt=""/>
            : <div style={{width:80,height:80,borderRadius:12,background:"#e8f5e9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,flexShrink:0}}>🌿</div>
          }
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <h3 style={{fontFamily:"Montserrat",fontSize:17,fontWeight:700,color:"#12355B",marginBottom:3}}>{item.title}</h3>
                <p style={{color:"#999",fontSize:13}}>{item.date} · {item.images.length} photo{item.images.length!==1?"s":""}</p>
              </div>
              <div style={{display:"flex",gap:8,flexShrink:0}}>
                <button onClick={()=>openEdit(item)} style={{...btn(false),padding:"7px 14px",fontSize:13}}><EditIcon sx={{fontSize:16}}/> Edit</button>
                <button onClick={()=>setDelId(item.id)} style={{...btn(false),padding:"7px 14px",fontSize:13,color:"#c62828",borderColor:"#ffcdd2"}}><DeleteIcon sx={{fontSize:16}}/> Del</button>
              </div>
            </div>
            <p style={{color:"#666",fontSize:14,marginTop:6,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{item.description}</p>
            {item.tags.length>0&&<div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:8}}>{item.tags.map(t=><span key={t} style={{background:"#e8f5e9",color:"#1B5E20",fontSize:11,fontWeight:600,padding:"2px 10px",borderRadius:20}}>{t}</span>)}</div>}
          </div>
        </div>
      ))}

      {/* Form modal */}
      {showForm && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={()=>setShowForm(false)}>
          <div style={{background:"white",borderRadius:22,width:"100%",maxWidth:660,maxHeight:"92vh",overflow:"auto"}} onClick={e=>e.stopPropagation()}>
            <div style={{padding:"22px 28px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h2 style={{fontFamily:"Montserrat",fontSize:20,fontWeight:800,color:"#12355B"}}>{form.id?"Edit":"Add"} Research</h2>
              <button onClick={()=>setShowForm(false)} style={{background:"#F6F7F9",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",fontSize:18}}>×</button>
            </div>
            <div style={{padding:"24px 28px",display:"grid",gap:16}}>
              <div><label style={lbl}>Title *</label><input value={form.title} onChange={e=>setForm(p=>({...p,title:e.target.value}))} style={inp} placeholder="Research title"/></div>
              <div><label style={lbl}>Description</label><textarea value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))} rows={5} style={{...inp,resize:"vertical"}} placeholder="Describe the research..."/></div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                <div><label style={lbl}>Date</label><input type="date" value={form.date} onChange={e=>setForm(p=>({...p,date:e.target.value}))} style={inp}/></div>
                <div><label style={lbl}>Tags (comma separated)</label><input value={form.tags} onChange={e=>setForm(p=>({...p,tags:e.target.value}))} style={inp} placeholder="Plant Biology, Field Study"/></div>
              </div>
              <div>
                <label style={lbl}>Photos</label>
                <div onClick={()=>fileRef.current?.click()} style={{border:"2px dashed #c8e6c9",borderRadius:12,padding:"28px 20px",textAlign:"center",cursor:"pointer",background:"#f9fdf9"}}>
                  <CloudUploadIcon sx={{fontSize:36,color:"#1B5E20",mb:1}}/>
                  <p style={{color:"#1B5E20",fontWeight:600,margin:"8px 0 4px"}}>Click or drag & drop</p>
                  <p style={{color:"#999",fontSize:13}}>PNG, JPG, WEBP</p>
                  {uploading&&<p style={{color:"#1B5E20",marginTop:8}}>Uploading...</p>}
                </div>
                <input ref={fileRef} type="file" multiple accept="image/*" style={{display:"none"}} onChange={e=>e.target.files&&handleFiles(e.target.files)}/>
                {form.images.length>0&&(
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(100px,1fr))",gap:10,marginTop:12}}>
                    {form.images.map((img,i)=>(
                      <div key={i} style={{position:"relative"}}>
                        <img src={img.url} style={{width:"100%",height:90,objectFit:"cover",borderRadius:8}} alt=""/>
                        <button onClick={()=>setForm(p=>({...p,images:p.images.filter((_,j)=>j!==i)}))} style={{position:"absolute",top:3,right:3,background:"rgba(0,0,0,.7)",color:"white",border:"none",borderRadius:"50%",width:22,height:22,cursor:"pointer",fontSize:13,lineHeight:1}}>×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div style={{display:"flex",gap:10,justifyContent:"flex-end",paddingTop:4}}>
                <button onClick={()=>setShowForm(false)} style={btn(false)}>Cancel</button>
                <button onClick={save} style={btn()}>{form.id?"Save Changes":"Add Research"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {delId&&<ConfirmDelete onCancel={()=>setDelId(null)} onConfirm={()=>del(delId)}/>}
    </div>
  );
}

// ──────────────────── PROJECTS ───────────────────────────────────────────────
function ProjectsTab({data,update,showToast}:any) {
  const [items, setItems] = useState<ProjectItem[]>([...data.projects]);
  const fileRefs = useRef<{[key:string]:HTMLInputElement|null}>({});

  const save = () => {update({projects:items});showToast("Projects saved!");};
  const add = () => setItems(p=>[...p,{id:Date.now().toString(),title:"New Project",description:"",emoji:"🔬",image:"",detail:""}]);
  const del = (id:string) => setItems(p=>p.filter(i=>i.id!==id));
  const upd = (id:string,k:string,v:string) => setItems(p=>p.map(i=>i.id===id?{...i,[k]:v}:i));
  const pickImg = async (id:string,files:FileList|null) => {
    if (!files?.[0]) return;
    const b64 = await fileToBase64(files[0]);
    upd(id,"image",b64);
  };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Projects</h1>
        <div style={{display:"flex",gap:10}}>
          <button onClick={add} style={btn(false)}><AddIcon sx={{fontSize:17}}/> Add</button>
          <button onClick={save} style={btn()}>💾 Save All</button>
        </div>
      </div>
      {items.map((item,i)=>(
        <div key={item.id} style={card}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <h3 style={{fontFamily:"Montserrat",fontSize:16,fontWeight:700,color:"#12355B"}}>Project {i+1}</h3>
            <button onClick={()=>del(item.id)} style={{...btn(false),padding:"6px 12px",fontSize:13,color:"#c62828",borderColor:"#ffcdd2"}}><DeleteIcon sx={{fontSize:15}}/></button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div><label style={lbl}>Title</label><input value={item.title} onChange={e=>upd(item.id,"title",e.target.value)} style={inp}/></div>
            <div><label style={lbl}>Emoji (no image)</label><input value={item.emoji} onChange={e=>upd(item.id,"emoji",e.target.value)} style={inp}/></div>
          </div>
          <div style={{marginTop:12}}><label style={lbl}>Short Description</label><textarea value={item.description} onChange={e=>upd(item.id,"description",e.target.value)} rows={2} style={{...inp,resize:"vertical"}}/></div>
          <div style={{marginTop:12}}><label style={lbl}>Detail Text (shown on project card)</label><textarea value={item.detail||""} onChange={e=>upd(item.id,"detail",e.target.value)} rows={2} style={{...inp,resize:"vertical"}}/></div>
          <div style={{marginTop:12,display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
            {item.image?<img src={item.image} style={{width:70,height:70,borderRadius:10,objectFit:"cover"}} alt=""/>:<div style={{width:70,height:70,borderRadius:10,background:"#e8f5e9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32}}>{item.emoji}</div>}
            <button onClick={()=>fileRefs.current[item.id]?.click()} style={btn(false)}>Upload Image</button>
            <input ref={el=>{fileRefs.current[item.id]=el}} type="file" accept="image/*" style={{display:"none"}} onChange={e=>pickImg(item.id,e.target.files)}/>
          </div>
        </div>
      ))}
    </div>
  );
}

// ──────────────────── SKILLS ─────────────────────────────────────────────────
function SkillsTab({data,update,showToast}:any) {
  const [groups, setGroups] = useState<SkillGroup[]>(JSON.parse(JSON.stringify(data.skills)));
  const save = () => {update({skills:groups});showToast("Skills saved!");};
  const addGroup = () => setGroups(g=>[...g,{id:Date.now().toString(),title:"New Group",skills:[]}]);
  const delGroup = (id:string) => setGroups(g=>g.filter(gr=>gr.id!==id));
  const updGroup = (id:string,title:string) => setGroups(g=>g.map(gr=>gr.id===id?{...gr,title}:gr));
  const addSkill = (gid:string) => setGroups(g=>g.map(gr=>gr.id===gid?{...gr,skills:[...gr.skills,{name:"New Skill",pct:50,level:"Intermediate"}]}:gr));
  const delSkill = (gid:string,si:number) => setGroups(g=>g.map(gr=>gr.id===gid?{...gr,skills:gr.skills.filter((_,i)=>i!==si)}:gr));
  const updSkill = (gid:string,si:number,k:string,v:any) => setGroups(g=>g.map(gr=>gr.id===gid?{...gr,skills:gr.skills.map((s,i)=>i===si?{...s,[k]:v}:s)}:gr));

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Skills</h1>
        <div style={{display:"flex",gap:10}}>
          <button onClick={addGroup} style={btn(false)}><AddIcon sx={{fontSize:17}}/> Add Group</button>
          <button onClick={save} style={btn()}>💾 Save All</button>
        </div>
      </div>
      {groups.map(gr=>(
        <div key={gr.id} style={card}>
          <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:16}}>
            <input value={gr.title} onChange={e=>updGroup(gr.id,e.target.value)} style={{...inp,flex:1,fontWeight:700}}/>
            <button onClick={()=>delGroup(gr.id)} style={{...btn(false),padding:"7px",color:"#c62828",borderColor:"#ffcdd2"}}><DeleteIcon sx={{fontSize:17}}/></button>
          </div>
          {gr.skills.map((s,si)=>(
            <div key={si} style={{display:"grid",gridTemplateColumns:"2fr 1fr 80px 36px",gap:10,alignItems:"center",marginBottom:10}}>
              <input value={s.name} onChange={e=>updSkill(gr.id,si,"name",e.target.value)} style={inp} placeholder="Skill name"/>
              <select value={s.level} onChange={e=>updSkill(gr.id,si,"level",e.target.value)} style={inp}>
                {["Learning","Beginner","Intermediate","Advanced","Expert"].map(l=><option key={l}>{l}</option>)}
              </select>
              <input type="number" min={0} max={100} value={s.pct} onChange={e=>updSkill(gr.id,si,"pct",+e.target.value)} style={inp}/>
              <button onClick={()=>delSkill(gr.id,si)} style={{...btn(false),padding:"7px",color:"#c62828",borderColor:"#ffcdd2",borderRadius:8}}><DeleteIcon sx={{fontSize:16}}/></button>
            </div>
          ))}
          <button onClick={()=>addSkill(gr.id)} style={{...btn(false),marginTop:6,fontSize:13}}><AddIcon sx={{fontSize:16}}/> Add Skill</button>
        </div>
      ))}
    </div>
  );
}

// ──────────────────── PUBLICATIONS ───────────────────────────────────────────
function PublicationsTab({data,update,showToast}:any) {
  const [items, setItems] = useState<PublicationItem[]>([...data.publications]);
  const [form, setForm] = useState<Partial<PublicationItem>|null>(null);
  const pdfRef = useRef<HTMLInputElement>(null);

  const save = () => {update({publications:items});showToast("Publications saved!");};
  const openAdd = () => setForm({title:"",journal:"",year:new Date().getFullYear().toString(),authors:"",link:"",pdfBase64:"",pdfName:""});
  const openEdit = (item:PublicationItem) => setForm({...item});
  const del = (id:string) => { const next = items.filter(i=>i.id!==id); setItems(next); update({publications:next}); showToast("Deleted!"); };
  const pickPdf = async (files:FileList|null) => {
    if (!files?.[0]) return;
    const b64 = await fileToBase64(files[0]);
    setForm(p=>p?{...p,pdfBase64:b64,pdfName:files[0].name}:p);
  };
  const saveForm = () => {
    if (!form?.title) return alert("Title required");
    let next: PublicationItem[];
    if (form.id) {
      next = items.map(i=>i.id===form.id?{...i,...form} as PublicationItem:i);
    } else {
      next = [{id:Date.now().toString(),...form} as PublicationItem,...items];
    }
    setItems(next);
    setForm(null);
    update({publications:next});
    showToast("Saved!");
  };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Publications</h1>
        <div style={{display:"flex",gap:10}}>
          <button onClick={openAdd} style={btn(false)}><AddIcon sx={{fontSize:17}}/> Add</button>
          <button onClick={save} style={btn()}>💾 Save</button>
        </div>
      </div>
      {items.length===0&&<div style={{...card,textAlign:"center",padding:"50px",color:"#888"}}><div style={{fontSize:48,marginBottom:10}}>📄</div><p>No publications yet.</p></div>}
      {items.map((pub,i)=>(
        <div key={pub.id} style={{...card,display:"flex",gap:16,alignItems:"flex-start"}}>
          <div style={{width:42,height:42,background:"#e8f5e9",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Montserrat",fontWeight:800,color:"#1B5E20",fontSize:16,flexShrink:0}}>{i+1}</div>
          <div style={{flex:1}}>
            <h3 style={{fontFamily:"Montserrat",fontSize:16,fontWeight:700,color:"#12355B",marginBottom:3}}>{pub.title}</h3>
            <p style={{color:"#555",fontSize:13}}>{pub.authors}</p>
            <p style={{color:"#1B5E20",fontSize:13,fontWeight:600}}>{pub.journal} · {pub.year}</p>
            {pub.pdfName&&<p style={{color:"#666",fontSize:12,marginTop:4}}>📎 {pub.pdfName}</p>}
          </div>
          <div style={{display:"flex",gap:8,flexShrink:0}}>
            <button onClick={()=>openEdit(pub)} style={{...btn(false),padding:"7px 12px",fontSize:13}}><EditIcon sx={{fontSize:15}}/></button>
            <button onClick={()=>del(pub.id)} style={{...btn(false),padding:"7px 12px",fontSize:13,color:"#c62828",borderColor:"#ffcdd2"}}><DeleteIcon sx={{fontSize:15}}/></button>
          </div>
        </div>
      ))}

      {form!==null&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={()=>setForm(null)}>
          <div style={{background:"white",borderRadius:22,width:"100%",maxWidth:600,maxHeight:"90vh",overflow:"auto"}} onClick={e=>e.stopPropagation()}>
            <div style={{padding:"20px 26px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h2 style={{fontFamily:"Montserrat",fontSize:19,fontWeight:800,color:"#12355B"}}>{form.id?"Edit":"Add"} Publication</h2>
              <button onClick={()=>setForm(null)} style={{background:"#F6F7F9",border:"none",borderRadius:"50%",width:32,height:32,cursor:"pointer",fontSize:18}}>×</button>
            </div>
            <div style={{padding:"22px 26px",display:"grid",gap:14}}>
              <div><label style={lbl}>Title *</label><input value={form.title||""} onChange={e=>setForm(p=>p?{...p,title:e.target.value}:p)} style={inp}/></div>
              <div><label style={lbl}>Authors</label><input value={form.authors||""} onChange={e=>setForm(p=>p?{...p,authors:e.target.value}:p)} style={inp} placeholder="Ali F., Smith J., ..."/></div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <div><label style={lbl}>Journal/Conference</label><input value={form.journal||""} onChange={e=>setForm(p=>p?{...p,journal:e.target.value}:p)} style={inp}/></div>
                <div><label style={lbl}>Year</label><input value={form.year||""} onChange={e=>setForm(p=>p?{...p,year:e.target.value}:p)} style={inp}/></div>
              </div>
              <div><label style={lbl}>DOI / Link (optional)</label><input value={form.link||""} onChange={e=>setForm(p=>p?{...p,link:e.target.value}:p)} style={inp} placeholder="https://doi.org/..."/></div>
              <div>
                <label style={lbl}>PDF Upload</label>
                <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
                  {form.pdfBase64?<span style={{color:"#1B5E20",fontWeight:600,fontSize:13}}>📎 {form.pdfName}</span>:<span style={{color:"#999",fontSize:13}}>No PDF</span>}
                  <button onClick={()=>pdfRef.current?.click()} style={btn(false)}><CloudUploadIcon sx={{fontSize:17}}/> Upload PDF</button>
                  {form.pdfBase64&&<button onClick={()=>setForm(p=>p?{...p,pdfBase64:"",pdfName:""}:p)} style={{...btn(false),color:"#c62828",borderColor:"#ffcdd2"}}>Remove</button>}
                </div>
                <input ref={pdfRef} type="file" accept=".pdf" style={{display:"none"}} onChange={e=>pickPdf(e.target.files)}/>
              </div>
              <div style={{display:"flex",gap:10,justifyContent:"flex-end",paddingTop:4}}>
                <button onClick={()=>setForm(null)} style={btn(false)}>Cancel</button>
                <button onClick={saveForm} style={btn()}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────── GALLERY ─────────────────────────────────────────────────
function GalleryTab({data,update,showToast}:any) {
  const [items, setItems] = useState<GalleryItem[]>([...data.gallery]);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const save = () => {update({gallery:items});showToast("Gallery saved!");};
  const del = (id:string) => setItems(p=>p.filter(i=>i.id!==id));
  const upd = (id:string,k:string,v:string) => setItems(p=>p.map(i=>i.id===id?{...i,[k]:v}:i));

  const handleFiles = async (files:FileList) => {
    setUploading(true);
    const b64s = await Promise.all(Array.from(files).map(f=>fileToBase64(f)));
    const newItems:GalleryItem[] = b64s.map(url=>({id:Date.now().toString()+Math.random(),image:url,caption:"",category:""}));
    setItems(p=>[...p,...newItems]);
    setUploading(false);
  };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Gallery <span style={{fontSize:16,fontWeight:500,color:"#888"}}>({items.length} photos)</span></h1>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>fileRef.current?.click()} style={btn(false)}><CloudUploadIcon sx={{fontSize:17}}/> Upload</button>
          <button onClick={save} style={btn()}>💾 Save</button>
        </div>
      </div>
      <input ref={fileRef} type="file" multiple accept="image/*" style={{display:"none"}} onChange={e=>e.target.files&&handleFiles(e.target.files)}/>
      {uploading&&<div style={{textAlign:"center",padding:20,color:"#1B5E20",fontWeight:600}}>Uploading images...</div>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
        {items.map(item=>(
          <div key={item.id} style={{background:"white",borderRadius:14,overflow:"hidden",boxShadow:"0 4px 12px rgba(0,0,0,.06)"}}>
            <img src={item.image} style={{width:"100%",height:160,objectFit:"cover"}} alt=""/>
            <div style={{padding:"12px 14px 14px",display:"grid",gap:8}}>
              <input value={item.caption} onChange={e=>upd(item.id,"caption",e.target.value)} style={{...inp,padding:"7px 10px",fontSize:13}} placeholder="Caption..."/>
              <input value={item.category} onChange={e=>upd(item.id,"category",e.target.value)} style={{...inp,padding:"7px 10px",fontSize:13}} placeholder="Category (Lab, Field, etc.)"/>
              <button onClick={()=>del(item.id)} style={{...btn(false),justifyContent:"center",color:"#c62828",borderColor:"#ffcdd2",padding:"6px"}}><DeleteIcon sx={{fontSize:16}}/></button>
            </div>
          </div>
        ))}
      </div>
      {items.length===0&&(
        <div onClick={()=>fileRef.current?.click()} style={{...card,textAlign:"center",padding:"60px",color:"#888",cursor:"pointer",border:"2px dashed #E5E7EB",background:"transparent"}}>
          <div style={{fontSize:56,marginBottom:12}}>📸</div><p>Click to upload gallery photos</p>
        </div>
      )}
    </div>
  );
}

// ──────────────────── CONTACT ────────────────────────────────────────────────
function ContactTab({data,update,showToast}:any) {
  const [contact, setContact] = useState({...data.contact});
  const save = () => {update({contact});showToast("Contact info saved!");};
  const fields = [
    {key:"email",label:"Email Address",placeholder:"you@example.com"},
    {key:"linkedin",label:"LinkedIn URL",placeholder:"https://linkedin.com/in/..."},
    {key:"orcid",label:"ORCID URL",placeholder:"https://orcid.org/0000-..."},
    {key:"github",label:"GitHub URL",placeholder:"https://github.com/..."},
    {key:"researchGate",label:"ResearchGate URL",placeholder:"https://researchgate.net/..."},
    {key:"phone",label:"Phone (optional)",placeholder:"+1 234 567 890"},
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Contact Info</h1>
        <button onClick={save} style={btn()}>💾 Save Changes</button>
      </div>
      <div style={card}>
        <div style={{display:"grid",gap:16}}>
          {fields.map(f=>(
            <div key={f.key}>
              <label style={lbl}>{f.label}</label>
              <input value={(contact as any)[f.key]||""} onChange={e=>setContact((p:any)=>({...p,[f.key]:e.target.value}))} style={inp} placeholder={f.placeholder}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────── THEME ─────────────────────────────────────────────────
const PRESETS = [
  {name:"Forest Green",primary:"#1B5E20",secondary:"#12355B",accent:"#4CAF50"},
  {name:"Ocean Blue",primary:"#0D47A1",secondary:"#1A237E",accent:"#2196F3"},
  {name:"Deep Purple",primary:"#4A148C",secondary:"#1A0533",accent:"#9C27B0"},
  {name:"Burnt Orange",primary:"#BF360C",secondary:"#3E2723",accent:"#FF5722"},
  {name:"Teal",primary:"#004D40",secondary:"#1A237E",accent:"#009688"},
  {name:"Rose",primary:"#880E4F",secondary:"#1A0533",accent:"#E91E63"},
];

function ThemeTab({data,update,showToast}:any) {
  const [theme, setTheme] = useState({...data.theme});
  const save = () => {update({theme});showToast("Theme applied!");};

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h1 style={{fontFamily:"Montserrat",fontSize:26,fontWeight:800,color:"#12355B"}}>Theme Colors</h1>
        <button onClick={save} style={btn()}>🎨 Apply Theme</button>
      </div>

      <div style={card}>
        <h2 style={h2s}>Color Presets</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12,marginBottom:20}}>
          {PRESETS.map(p=>(
            <button key={p.name} onClick={()=>setTheme({primary:p.primary,secondary:p.secondary,accent:p.accent})}
              style={{background:"white",border:`2px solid ${theme.primary===p.primary?"#1B5E20":"#E5E7EB"}`,borderRadius:14,padding:14,cursor:"pointer",textAlign:"left",boxShadow:"0 2px 8px rgba(0,0,0,.05)"}}>
              <div style={{display:"flex",gap:6,marginBottom:8}}>
                <div style={{width:24,height:24,borderRadius:6,background:p.primary}}/>
                <div style={{width:24,height:24,borderRadius:6,background:p.secondary}}/>
                <div style={{width:24,height:24,borderRadius:6,background:p.accent}}/>
              </div>
              <span style={{fontSize:13,fontWeight:600,color:"#333"}}>{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={card}>
        <h2 style={h2s}>Custom Colors</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:20}}>
          {([["primary","Primary (buttons, links)"],["secondary","Secondary (headings)"],["accent","Accent (highlights)"]] as const).map(([k,label])=>(
            <div key={k}>
              <label style={lbl}>{label}</label>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <input type="color" value={(theme as any)[k]} onChange={e=>setTheme((p:any)=>({...p,[k]:e.target.value}))}
                  style={{width:46,height:40,borderRadius:8,border:"2px solid #E5E7EB",cursor:"pointer",padding:2}}/>
                <input value={(theme as any)[k]} onChange={e=>setTheme((p:any)=>({...p,[k]:e.target.value}))} style={{...inp,flex:1}} placeholder="#000000"/>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop:24,padding:"16px 20px",borderRadius:14,background:`linear-gradient(135deg,${theme.primary},${theme.secondary})`,color:"white",fontFamily:"Montserrat",fontWeight:700,fontSize:16}}>
          Preview: <span style={{color:theme.accent}}>Accent Color</span> on gradient
        </div>
      </div>
    </div>
  );
}

// ──────────────────── CONFIRM DELETE ─────────────────────────────────────────
function ConfirmDelete({onCancel,onConfirm}:{onCancel:()=>void;onConfirm:()=>void}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:3000,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{background:"white",borderRadius:20,padding:40,maxWidth:360,textAlign:"center",boxShadow:"0 20px 60px rgba(0,0,0,.2)"}}>
        <div style={{fontSize:46,marginBottom:14}}>🗑️</div>
        <h3 style={{fontFamily:"Montserrat",fontSize:20,fontWeight:700,color:"#12355B",marginBottom:10}}>Delete this item?</h3>
        <p style={{color:"#666",marginBottom:26,fontSize:14}}>This cannot be undone.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center"}}>
          <button onClick={onCancel} style={{padding:"10px 24px",borderRadius:50,border:"2px solid #E5E7EB",background:"white",cursor:"pointer",fontWeight:600}}>Cancel</button>
          <button onClick={onConfirm} style={{padding:"10px 24px",borderRadius:50,background:"#c62828",color:"white",border:"none",cursor:"pointer",fontWeight:600}}>Delete</button>
        </div>
      </div>
    </div>
  );
}
