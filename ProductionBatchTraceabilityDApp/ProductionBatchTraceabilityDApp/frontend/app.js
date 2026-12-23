import { ethers } from "ethers";
let provider, signer, contract, account, managerAddress;
const $ = (id) => document.getElementById(id);
const labels = ["Mới tạo", "Đang sản xuất", "Hoàn thành"];
function message(id, text, ok=false){$(id).textContent=text;$(id).style.color=ok?"#167448":"#b42332";}
function short(a){return a?`${a.slice(0,6)}…${a.slice(-4)}`:"—";}
async function loadContract(){const info=await fetch("/contract-info.json").then(r=>r.json());if(!info.address)throw Error("Chưa có địa chỉ contract. Hãy deploy trước.");contract=new ethers.Contract(info.address,info.abi,signer);managerAddress=await contract.factoryManager();}
async function connect(){try{if(!window.ethereum)throw Error("Chưa cài MetaMask. Hãy cài extension MetaMask.");provider=new ethers.BrowserProvider(window.ethereum);await provider.send("eth_requestAccounts",[]);signer=await provider.getSigner();account=await signer.getAddress();const net=await provider.getNetwork();if(Number(net.chainId)!==31337)throw Error("Hãy chuyển MetaMask sang Hardhat Local (Chain ID 31337).");await loadContract();$("walletInfo").textContent=`Ví ${short(account)} · Manager ${short(managerAddress)} · Chain ${net.chainId}`;["create","advance","lookup","grant","revoke"].forEach(id=>$(id).disabled=false);message("createMsg","Ví đã kết nối.",true); }catch(e){message("createMsg",e.shortMessage||e.message);}}
async function tx(action,msgId){try{message(msgId,"Đang chờ xác nhận trên MetaMask...");const tx=await action();message(msgId,`Đã gửi giao dịch: ${tx.hash}\nĐang chờ xác nhận...`,true);await tx.wait();message(msgId,"Giao dịch thành công và đã ghi lên Blockchain.",true);}catch(e){message(msgId,e.shortMessage||e.reason||e.message);}}
$("connect").onclick=connect;
$("create").onclick=()=>tx(()=>contract.createBatch($("createId").value.trim(),$("staffAddress").value.trim()),"createMsg");
$("advance").onclick=()=>tx(()=>contract.advanceBatchStatus($("advanceId").value.trim()),"advanceMsg");
$("grant").onclick=()=>tx(()=>contract.setStaff($("staffToSet").value.trim(),true),"staffMsg");
$("revoke").onclick=()=>tx(()=>contract.setStaff($("staffToSet").value.trim(),false),"staffMsg");
$("lookup").onclick=async()=>{try{const id=$("lookupId").value.trim();const b=await contract.getBatch(id);const status=Number(b[2]);$("lookupResult").classList.remove("hidden");$("lookupResult").innerHTML=`<b>Mã lô:</b> ${id}<br><b>Người phụ trách:</b> ${b[1]}<br><b>Trạng thái:</b> ${labels[status]}<br><b>Tạo lúc:</b> ${new Date(Number(b[3])*1000).toLocaleString()}<br><b>Cập nhật:</b> ${new Date(Number(b[4])*1000).toLocaleString()}`;$("cardCode").textContent=id;$("cardManager").textContent=short(b[1]);$("cardStatus").textContent=labels[status];[0,1,2].forEach(i=>{$(`step${i}`).className=i<status?"done":i===status?"active":""});message("lookupMsg","Đã đọc dữ liệu từ Blockchain.",true);}catch(e){message("lookupMsg",e.shortMessage||e.reason||e.message);}};
if(window.ethereum)window.ethereum.on("accountsChanged",()=>location.reload());
