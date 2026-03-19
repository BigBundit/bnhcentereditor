import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Plus, Copy, RefreshCw, ChevronUp, ChevronDown, X, Eye, Code, Search, Check, Download, Upload } from 'lucide-react';

const STORAGE_KEY = 'bnh_clinic_items';

interface ClinicItem {
  id: number;
  name: string;
  location: string;
  href: string;
}

const DEFAULT_ITEMS: ClinicItem[] = [
  {id:1,name:"ศูนย์ตรวจสุขภาพ",location:"โรงพยาบาล BNH ชั้น 4",href:"advance-diagnostic-centre/"},
  {id:2,name:"ศูนย์ประสานงานรับและส่งต่อผู้ป่วย",location:"โรงพยาบาล BNH ชั้น 1",href:"bnh-referral-centre/"},
  {id:3,name:"ศูนย์ BOOCS@BNH",location:"โรงพยาบาล BNH ชั้น 1",href:"boocs-centre/"},
  {id:4,name:"ศูนย์สุขภาพเต้านม",location:"โรงพยาบาล BNH ชั้น 1",href:"../breast-health-centre/"},
  {id:5,name:"ศูนย์หัวใจ ไต เมตาบอลิซึม",location:"โรงพยาบาล BNH ชั้น 4",href:"cardiovascular-kidney-metabolic-centre.html"},
  {id:6,name:"ศูนย์ทันตกรรม",location:"โรงพยาบาล BNH ชั้น 1",href:"dental-centre/"},
  {id:7,name:"ศูนย์ผิวพรรณและความงาม",location:"โรงพยาบาล BNH ชั้น L1",href:"dermatology-and-beauty-centre.html"},
  {id:8,name:"ศูนย์ภาพวินิจฉัยทางการแพทย์",location:"โรงพยาบาล BNH ชั้น 1",href:"diagnostic-imaging/"},
  {id:9,name:"ศูนย์ระบบทางเดินอาหาร",location:"โรงพยาบาล BNH ชั้น 3",href:"digestive-care-centre.html"},
  {id:10,name:"ศูนย์กระดูกและข้อครบวงจร",location:"โรงพยาบาล BNH ชั้น 2 Zone A",href:"comprehensive-orthopaedics-centre/"},
  {id:11,name:"ศูนย์กระดูกสันหลัง",location:"โรงพยาบาล BNH ชั้น 7 โซน A",href:"../"},
  {id:12,name:"ศูนย์รักษาระบบปัสสาวะสตรี",location:"โรงพยาบาล BNH ชั้น 3",href:"../"},
  {id:13,name:"ศูนย์มะเร็งนรีเวช",location:"โรงพยาบาล BNH ชั้น 4",href:"gynecology-centre/"},
  {id:14,name:"แผนกหู คอ จมูก",location:"โรงพยาบาล BNH ชั้น 2",href:"ear-nose-throat-department/"},
  {id:15,name:"คลินิกไอเรื้อรัง",location:"โรงพยาบาล BNH ชั้น 4 โซน B",href:"../coughclinic.html"},
  {id:16,name:"แผนกไตเทียม",location:"โรงพยาบาล BNH ชั้น 3",href:"haemodialysis-department/"},
  {id:17,name:"แผนกผู้ป่วยวิกฤต (ไอซียู)",location:"โรงพยาบาล BNH ชั้น 3",href:"intensive-care-unit-icu/"},
  {id:18,name:"แผนกห้องคลอด",location:"โรงพยาบาล BNH ชั้น 3",href:"labour-rooms/"},
  {id:19,name:"แผนกทารกแรกเกิด",location:"โรงพยาบาล BNH ชั้น 3 โซน B",href:"nursery-department/"},
  {id:20,name:"แผนกกุมารเวช",location:"โรงพยาบาล BNH ชั้น 2",href:"paediatrics-department/"},
  {id:21,name:"แผนกเวชศาสตร์ฟื้นฟูและกายภาพบำบัด",location:"โรงพยาบาล BNH ชั้น 2",href:"rehabilitation-and-physical-therapy/"},
  {id:22,name:"แผนกศัลยกรรมและทางเดินปัสสาวะ",location:"โรงพยาบาล BNH ชั้น 1",href:"surgery-and-urology-department/"},
  {id:23,name:"แผนกอายุรกรรม",location:"โรงพยาบาล BNH ชั้น 4",href:"internal-medicine/"},
  {id:24,name:"คลินิกเวชศาสตร์การท่องเที่ยวนานาชาติ",location:"โรงพยาบาล BNH ชั้น 4",href:"international-travel-medicine-clinic.html"},
  {id:25,name:"คลินิกศัลยกรรมลำไส้ใหญ่และทวารหนัก",location:"โรงพยาบาล BNH ชั้น 4",href:"colorectal-haemorrhoid-centre/"},
  {id:26,name:"ศูนย์รักษาโรคหอบหืดและภูมิแพ้",location:"โรงพยาบาล BNH ชั้น 1",href:"../baacbnh/"},
  {id:27,name:"แผนกตา",location:"โรงพยาบาล BNH ชั้น 2",href:"eye-department/"},
  {id:28,name:"แผนกเวชศาสตร์ฉุกเฉิน",location:"โรงพยาบาล BNH ชั้น 1",href:"emergency-department/"},
  {id:29,name:"ศูนย์สมองและระบบประสาท",location:"โรงพยาบาล BNH ชั้น 4 Zone B",href:"neuroscience-center/"},
];

const CSS_BLOCK = `<style>
.medical-services{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:0 auto;max-width:1080px;padding:4px}
.clinic-heading-wrap{text-align:center;margin-bottom:44px;padding-bottom:20px;position:relative}
.clinic-heading-wrap::after{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:70px;height:2px;background:linear-gradient(90deg,transparent,#DAA520 30%,#B8860B 50%,#DAA520 70%,transparent)}
a.service-button{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:18px 44px 18px 20px;background:#ffffff;color:#1a3a3a;text-decoration:none;border-radius:10px;box-shadow:0 1px 4px rgba(0,0,0,.06),0 4px 14px rgba(0,60,50,.05);border:1px solid rgba(184,134,11,.15);border-left:4px solid #B8860B;transition:all .3s ease;position:relative;min-height:76px;text-align:left}
a.service-button:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(19,99,75,.11),0 2px 6px rgba(0,0,0,.06);border-left-color:#13634B;background:#f7fdf9;text-decoration:none;color:#13634B}
a.service-button strong{font-size:.95rem;font-weight:600;color:#1a3a3a;line-height:1.4;margin-bottom:4px;display:block}
a.service-button:hover strong{color:#13634B}
a.service-button span{font-size:.78rem;color:#8a9e9a}
a.service-button::after{content:'›';position:absolute;right:16px;top:50%;transform:translateY(-50%);color:#B8860B;font-size:1.4rem;line-height:1;opacity:.7;transition:all .3s ease}
a.service-button:hover::after{opacity:1;right:12px;color:#13634B}
@media(max-width:900px){.medical-services{grid-template-columns:repeat(2,1fr)}}
@media(max-width:480px){.medical-services{grid-template-columns:1fr}}
</style>`;

function genHTML(items: ClinicItem[]){
  const rows = items.map(i =>
    `  <a href="${i.href}" class="service-button"><strong>${i.name}</strong><span>${i.location}</span></a>`
  ).join('\n');
  return `${CSS_BLOCK}\n\n<div class="clinic-heading-wrap">\n  <center><h2>คลินิกและศูนย์รักษา</h2></center>\n</div>\n\n<div class="medical-services">\n${rows}\n</div>`;
}

let uid = 200;

function loadItems(): ClinicItem[] {
  try{
    const saved = localStorage.getItem(STORAGE_KEY);
    if(saved) return JSON.parse(saved);
  }catch(e){}
  return DEFAULT_ITEMS;
}

export default function App() {
  const [items, setItems] = useState<ClinicItem[]>(loadItems);
  const [openId, setOpenId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'preview' | 'html' | 'css'>('preview');
  const [copied, setCopied] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const exportCSV = () => {
    const headers = ['id', 'name', 'location', 'href'];
    const csvRows = [headers.join(',')];

    items.forEach(item => {
      const values = headers.map(header => {
        const val = item[header as keyof ClinicItem] ? String(item[header as keyof ClinicItem]) : '';
        if (val.includes(',') || val.includes('"') || val.includes('\n')) {
          return `"${val.replace(/"/g, '""')}"`;
        }
        return val;
      });
      csvRows.push(values.join(','));
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'bnh_clinic_items.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const importCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const rows = text.split('\n').filter(row => row.trim() !== '');
      if (rows.length < 2) {
         alert('ไฟล์ CSV ไม่มีข้อมูล หรือรูปแบบไม่ถูกต้อง');
         return;
      }

      const parseCSVLine = (line: string) => {
        const result = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
          const char = line[i];
          if (char === '"' && line[i+1] === '"') {
            current += '"';
            i++;
          } else if (char === '"') {
            inQuotes = !inQuotes;
          } else if (char === ',' && !inQuotes) {
            result.push(current);
            current = '';
          } else {
            current += char;
          }
        }
        result.push(current);
        return result;
      };

      const newItems: ClinicItem[] = [];
      let maxId = uid;

      for (let i = 1; i < rows.length; i++) {
        const values = parseCSVLine(rows[i]);
        if (values.length >= 2) {
          const idVal = parseInt(values[0]);
          const id = isNaN(idVal) ? ++maxId : idVal;
          if (id > maxId) maxId = id;

          newItems.push({
            id: id,
            name: values[1] || '',
            location: values[2] || '',
            href: values[3] || ''
          });
        }
      }
      
      uid = maxId;
      setItems(newItems);
      setSavedMsg('นำเข้า CSV สำเร็จ ✓');
      setTimeout(() => setSavedMsg(''), 2000);
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Auto-save to localStorage
  useEffect(()=>{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    setSavedMsg('บันทึกอัตโนมัติแล้ว ✓');
    const t = setTimeout(()=>setSavedMsg(''),2000);
    return ()=>clearTimeout(t);
  },[items]);

  const filtered = useMemo(()=>
    items.filter(i=> search==='' || i.name.includes(search) || i.location.includes(search))
  ,[items,search]);

  const update = (id: number, field: keyof ClinicItem, val: string) => {
    setItems(p => p.map(i => i.id === id ? { ...i, [field]: val } : i));
  };

  const del = (id: number) => {
    if(confirm('ลบรายการนี้?')){
      setItems(p => p.filter(i => i.id !== id));
      setOpenId(null);
    }
  };

  const add = () => {
    const n: ClinicItem = { id: ++uid, name: 'ชื่อศูนย์ใหม่', location: 'โรงพยาบาล BNH ชั้น 1', href: '#' };
    setItems(p => [...p, n]);
    setOpenId(n.id);
  };

  const move = (id: number, dir: number) => {
    setItems(p => {
      const a = [...p];
      const idx = a.findIndex(i => i.id === id);
      const to = idx + dir;
      if (to < 0 || to >= a.length) return p;
      [a[idx], a[to]] = [a[to], a[idx]];
      return a;
    });
  };

  const reset = () => {
    if(confirm('รีเซ็ตกลับข้อมูลเริ่มต้น?')){
      setItems(DEFAULT_ITEMS);
    }
  };

  const html = useMemo(() => genHTML(items), [items]);

  const copy = () => {
    const textToCopy = tab === 'css' ? CSS_BLOCK : html;
    navigator.clipboard.writeText(textToCopy).then(()=>{
      setCopied(true);
      setTimeout(()=>setCopied(false),2500);
    });
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Left Panel */}
      <div className="w-[420px] bg-white flex flex-col border-r-2 border-slate-200 overflow-hidden shrink-0">
        <div className="px-[18px] py-[14px] bg-[#13634B] text-white flex items-center gap-[10px] shrink-0">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/></svg>
          <h1 className="text-[0.95rem] font-bold m-0">BNH Clinic Editor</h1>
          <span className="text-[0.7rem] bg-white/20 px-2 py-0.5 rounded-full">medical-services</span>
        </div>
        
        <div className="px-[14px] py-[10px] border-b border-slate-200 flex gap-2 items-center bg-[#fafafa] shrink-0 flex-wrap">
          <button 
            className="px-[14px] py-[7px] border-none rounded-md cursor-pointer text-[0.82rem] font-semibold transition-all flex items-center gap-[5px] whitespace-nowrap bg-[#13634B] text-white hover:bg-[#0e4d3b]" 
            onClick={add}
          >
            <Plus className="w-3.5 h-3.5" /> เพิ่ม
          </button>
          <button 
            className={`px-[14px] py-[7px] border-none rounded-md cursor-pointer text-[0.82rem] font-semibold transition-all flex items-center gap-[5px] whitespace-nowrap text-white ${copied ? 'bg-emerald-500' : 'bg-[#B8860B] hover:bg-[#9a7009]'}`} 
            onClick={copy}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied!" : (tab === 'css' ? "Copy CSS" : "Copy HTML")}
          </button>
          
          <div className="h-6 w-px bg-slate-300 mx-1 hidden sm:block"></div>
          
          <button 
            className="px-[10px] py-[7px] border border-slate-300 rounded-md cursor-pointer text-[0.82rem] font-semibold transition-all flex items-center gap-[5px] whitespace-nowrap bg-white text-slate-700 hover:bg-slate-50" 
            onClick={() => fileInputRef.current?.click()}
            title="นำเข้าข้อมูลจากไฟล์ CSV"
          >
            <Upload className="w-3.5 h-3.5" /> Import
          </button>
          <input
            type="file"
            accept=".csv"
            ref={fileInputRef}
            onChange={importCSV}
            className="hidden"
          />
          <button 
            className="px-[10px] py-[7px] border border-slate-300 rounded-md cursor-pointer text-[0.82rem] font-semibold transition-all flex items-center gap-[5px] whitespace-nowrap bg-white text-slate-700 hover:bg-slate-50" 
            onClick={exportCSV}
            title="ส่งออกข้อมูลเป็นไฟล์ CSV"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>

          <span className="text-[0.78rem] text-slate-400 ml-auto font-medium flex items-center gap-1">
            {items.length} รายการ 
            {savedMsg && <span className="text-emerald-500 text-[0.7rem] ml-1">{savedMsg}</span>}
          </span>
        </div>

        <div className="px-[14px] py-[8px] border-b border-slate-200 shrink-0 relative">
          <Search className="w-4 h-4 absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            placeholder="ค้นหา..." 
            value={search} 
            onChange={e => setSearch(e.target.value)}
            className="w-full py-[7px] pr-[12px] pl-[30px] border border-slate-200 rounded-md text-[0.84rem] outline-none bg-slate-50 focus:border-[#13634B] focus:bg-white transition-colors"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-[10px] space-y-[5px]">
          {filtered.length === 0 && <div className="text-center p-10 text-slate-400 text-[0.88rem]">ไม่พบรายการ</div>}
          {filtered.map(item => {
            const realIdx = items.findIndex(i => i.id === item.id);
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`border rounded-lg overflow-hidden transition-all ${isOpen ? 'border-[#13634B] shadow-[0_0_0_2px_rgba(19,99,75,0.08)]' : 'border-slate-200 hover:border-[#daa52055] hover:shadow-sm'}`}>
                <div className="px-[10px] py-[9px] flex items-center gap-[8px] cursor-pointer select-none" onClick={() => setOpenId(isOpen ? null : item.id)}>
                  <div className="w-5 h-5 rounded-full bg-slate-100 text-[0.68rem] font-bold text-slate-500 flex items-center justify-center shrink-0">
                    {realIdx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.86rem] font-semibold text-[#1a3a3a] whitespace-nowrap overflow-hidden text-ellipsis">{item.name}</div>
                    <div className="text-[0.73rem] text-[#8a9e9a] mt-[1px] whitespace-nowrap overflow-hidden text-ellipsis">{item.location}</div>
                  </div>
                  <div className="flex gap-[3px] shrink-0" onClick={e => e.stopPropagation()}>
                    <button className="p-[3px] px-[7px] border-none rounded cursor-pointer text-[0.72rem] font-semibold transition-colors bg-slate-100 text-slate-600 hover:bg-slate-200" onClick={() => move(item.id, -1)}>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-[3px] px-[7px] border-none rounded cursor-pointer text-[0.72rem] font-semibold transition-colors bg-slate-100 text-slate-600 hover:bg-slate-200" onClick={() => move(item.id, +1)}>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-[3px] px-[7px] border-none rounded cursor-pointer text-[0.72rem] font-semibold transition-colors bg-red-100 text-red-600 hover:bg-red-200" onClick={() => del(item.id)}>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {isOpen && (
                  <div className="px-[12px] py-[10px] border-t border-slate-50 bg-[#fafcff] flex flex-col gap-[7px]">
                    <div className="flex flex-col gap-[3px]">
                      <label className="text-[0.68rem] font-bold text-slate-500 uppercase tracking-wider">ชื่อศูนย์ / คลินิก / แผนก</label>
                      <input 
                        value={item.name} 
                        onChange={e => update(item.id, 'name', e.target.value)} 
                        placeholder="เช่น ศูนย์ตรวจสุขภาพ" 
                        autoFocus
                        className="px-[10px] py-[7px] border border-slate-200 rounded-md text-[0.84rem] outline-none w-full transition-all focus:border-[#13634B] focus:shadow-[0_0_0_2px_rgba(19,99,75,0.06)]"
                      />
                    </div>
                    <div className="flex flex-col gap-[3px]">
                      <label className="text-[0.68rem] font-bold text-slate-500 uppercase tracking-wider">หัวข้อย่อย (ชั้น / ที่ตั้ง)</label>
                      <input 
                        value={item.location} 
                        onChange={e => update(item.id, 'location', e.target.value)} 
                        placeholder="เช่น โรงพยาบาล BNH ชั้น 4"
                        className="px-[10px] py-[7px] border border-slate-200 rounded-md text-[0.84rem] outline-none w-full transition-all focus:border-[#13634B] focus:shadow-[0_0_0_2px_rgba(19,99,75,0.06)]"
                      />
                    </div>
                    <div className="flex flex-col gap-[3px]">
                      <label className="text-[0.68rem] font-bold text-slate-500 uppercase tracking-wider">ลิงค์ URL</label>
                      <input 
                        value={item.href} 
                        onChange={e => update(item.id, 'href', e.target.value)} 
                        placeholder="เช่น advance-diagnostic-centre/"
                        className="px-[10px] py-[7px] border border-slate-200 rounded-md text-[0.84rem] outline-none w-full transition-all focus:border-[#13634B] focus:shadow-[0_0_0_2px_rgba(19,99,75,0.06)]"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="text-center p-[8px] text-[0.73rem] text-slate-400 border-t border-slate-100 shrink-0 bg-white">
          คลิกรายการเพื่อแก้ไข • ข้อมูลบันทึกอัตโนมัติใน browser
          <span className="ml-2 cursor-pointer text-red-400 hover:text-red-500 transition-colors inline-flex items-center gap-1" onClick={reset}>
            <RefreshCw className="w-3 h-3" /> รีเซ็ต
          </span>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex flex-col overflow-hidden bg-slate-50 flex-1">
        <div className="px-[20px] py-[11px] bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="text-[0.88rem] font-semibold flex items-center gap-[8px]">
            <span className="w-[7px] h-[7px] rounded-full bg-emerald-500 animate-pulse"></span>
            Live Preview
          </div>
          <span className="text-[0.73rem] text-slate-400">อัปเดตทันทีเมื่อแก้ไข • บันทึกอัตโนมัติ</span>
        </div>
        
        <div className="flex border-b border-slate-800 bg-slate-900 shrink-0">
          <div 
            className={`px-[20px] py-[9px] text-[0.8rem] cursor-pointer border-b-2 transition-all font-medium flex items-center gap-2 ${tab === 'preview' ? 'text-white border-[#B8860B]' : 'text-slate-400 border-transparent hover:text-slate-300'}`} 
            onClick={() => setTab('preview')}
          >
            <Eye className="w-4 h-4" /> Preview
          </div>
          <div 
            className={`px-[20px] py-[9px] text-[0.8rem] cursor-pointer border-b-2 transition-all font-medium flex items-center gap-2 ${tab === 'html' ? 'text-white border-[#B8860B]' : 'text-slate-400 border-transparent hover:text-slate-300'}`} 
            onClick={() => setTab('html')}
          >
            <Code className="w-4 h-4" /> HTML Output
          </div>
          <div 
            className={`px-[20px] py-[9px] text-[0.8rem] cursor-pointer border-b-2 transition-all font-medium flex items-center gap-2 ${tab === 'css' ? 'text-white border-[#B8860B]' : 'text-slate-400 border-transparent hover:text-slate-300'}`} 
            onClick={() => setTab('css')}
          >
            <Code className="w-4 h-4" /> CSS Output
          </div>
        </div>

        {tab === 'preview' ? (
          <div className="flex-1 overflow-auto p-[24px]">
            <div className="bg-white rounded-xl p-[40px_24px] max-w-[860px] mx-auto shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
              <div className="text-center text-[#13634B] text-[1.5rem] font-bold mb-[6px]">คลินิกและศูนย์รักษา</div>
              <div className="w-[70px] h-[2px] mx-auto mb-[28px] bg-[linear-gradient(90deg,transparent,#DAA520_30%,#B8860B_50%,#DAA520_70%,transparent)]"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[11px]">
                {items.map(item => (
                  <div key={item.id} className="flex flex-col justify-center p-[15px_36px_15px_15px] bg-white border border-[#B8860B]/15 border-l-[4px] border-l-[#B8860B] rounded-lg relative shadow-[0_1px_3px_rgba(0,0,0,0.05)] min-h-[68px] transition-all hover:-translate-y-[2px] hover:shadow-[0_6px_18px_rgba(19,99,75,0.1)] hover:border-l-[#13634B] hover:bg-[#f7fdf9] group cursor-pointer">
                    <strong className="text-[0.86rem] font-semibold leading-[1.35] block text-[#1a3a3a] mb-[3px] group-hover:text-[#13634B]">{item.name || '—'}</strong>
                    <span className="text-[0.72rem] text-[#8a9e9a]">{item.location}</span>
                    <span className="absolute right-[11px] top-1/2 -translate-y-1/2 text-[#B8860B] text-[1.3rem] opacity-70 leading-none group-hover:text-[#13634B] group-hover:opacity-100 group-hover:right-[8px] transition-all">›</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : tab === 'html' ? (
          <div className="flex-1 overflow-hidden flex flex-col">
            <textarea 
              value={html} 
              readOnly 
              spellCheck={false}
              className="flex-1 w-full bg-slate-900 text-sky-300 border-none p-[16px] font-mono text-[0.76rem] leading-[1.6] resize-none outline-none"
            />
          </div>
        ) : (
          <div className="flex-1 overflow-hidden flex flex-col">
            <textarea 
              value={CSS_BLOCK} 
              readOnly 
              spellCheck={false}
              className="flex-1 w-full bg-slate-900 text-pink-300 border-none p-[16px] font-mono text-[0.76rem] leading-[1.6] resize-none outline-none"
            />
          </div>
        )}
      </div>
    </div>
  );
}
