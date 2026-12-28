// 샘플 페이지(index.html). 서버 저장 없이 메모리에만 보관한다
const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const badge = ({ label, color }) => `<span class="wds-badge wds-${color}">${label}</span>`
const nextId = list => Math.max(0, ...list.map(v => v.id)) + 1

// ---------- 재고 ----------
const warehouses = [
    { value: 'all', label: '전체 창고' }
    , { value: 'seoul', label: '서울 본창고' }
    , { value: 'busan', label: '부산 물류센터' }
    , { value: 'gwangju', label: '광주 물류센터' }
]
const categories = [
    { value: 'all', label: '전체 분류' }
    , { value: 'raw', label: '원자재' }
    , { value: 'part', label: '부품' }
    , { value: 'goods', label: '완제품' }
]
const items = [
    { code: 'RM-1001', name: '냉연강판 1.2T', category: 'raw', wh: '서울 본창고', qty: 1240, safe: 500, unit: 'EA', price: 18500 }
    , { code: 'RM-1002', name: '알루미늄 판재 2.0T', category: 'raw', wh: '서울 본창고', qty: 320, safe: 400, unit: 'EA', price: 24300 }
    , { code: 'PT-2010', name: '베어링 6204ZZ', category: 'part', wh: '부산 물류센터', qty: 2850, safe: 1000, unit: 'EA', price: 3200 }
    , { code: 'PT-2011', name: '육각볼트 M8x30', category: 'part', wh: '부산 물류센터', qty: 0, safe: 3000, unit: 'EA', price: 120 }
    , { code: 'PT-2015', name: '고무 개스킷 Ø50', category: 'part', wh: '광주 물류센터', qty: 180, safe: 300, unit: 'EA', price: 850 }
    , { code: 'GD-3001', name: '모터 유닛 A형', category: 'goods', wh: '서울 본창고', qty: 96, safe: 50, unit: 'SET', price: 145000 }
    , { code: 'GD-3002', name: '모터 유닛 B형', category: 'goods', wh: '광주 물류센터', qty: 42, safe: 50, unit: 'SET', price: 168000 }
    , { code: 'GD-3010', name: '제어 보드 v2', category: 'goods', wh: '서울 본창고', qty: 215, safe: 100, unit: 'EA', price: 52000 }
]

const STATUS = {
    ok: { label: '정상', color: 'green' }
    , low: { label: '부족', color: 'orange' }
    , out: { label: '품절', color: 'red' }
}
const status = (qty, safe) => qty === 0 ? 'out' : qty < safe ? 'low' : 'ok'
const search = $('#search')
const selected = new Set()

for (const [name, list] of [['warehouse', warehouses], ['category', categories]]) {
    search.elements[name].innerHTML = list.map(o => `<option value="${o.value}">${o.label}</option>`).join('')
}
$('#tab-stock').textContent = `재고현황 ${items.length}`
$('#summary').innerHTML = [
    { label: '전체 품목', value: items.length.toLocaleString(), color: 'gray' }
    , { label: '재고 부족', value: items.filter(i => status(i.qty, i.safe) === 'low').length, color: 'orange' }
    , { label: '품절', value: items.filter(i => status(i.qty, i.safe) === 'out').length, color: 'red' }
    , { label: '재고 금액', value: items.reduce((s, i) => s + i.qty * i.price, 0).toLocaleString() + '원', color: 'blue' }
].map(s => `<div class="rounded-ctl-md border border-line-neutral-secondary shadow-wds-small p-3">
    <div class="typo-label1 text-fg-neutral-secondary">${s.label}</div>
    <div class="mt-1 text-right typo-title1 typo-bold" style="color: var(--wds-palette-${s.color}-700)">${s.value}</div>
</div>`).join('')

$('#items').innerHTML = items.map(i => `<tr data-code="${i.code}">
    <td><label class="wds-check"><input type="checkbox" class="wds-checkbox" aria-label="${i.code} 선택"></label></td>
    <td><span class="font-mono text-fg-neutral-secondary">${i.code}</span></td>
    <td>${badge(STATUS[status(i.qty, i.safe)])}</td>
    <td>${esc(i.name)}</td>
    <td><button type="button" class="text-fg-brand-primary hover:underline cursor-pointer" data-company>${i.wh}</button></td>
    <td class="text-right"><span class="typo-medium">${i.qty.toLocaleString()}</span> <span class="text-fg-neutral-secondary">${i.unit}</span></td>
    <td class="text-right"><span class="text-fg-neutral-secondary">${i.safe.toLocaleString()}</span></td>
    <td class="text-right">${i.price.toLocaleString()}</td>
</tr>`).join('') + '<tr id="no-items" hidden><td colspan="8" class="text-center text-fg-neutral-tertiary">데이터가 없습니다</td></tr>'

const visible = () => $$('#items tr[data-code]').filter(tr => !tr.hidden)
function updateTotal() {
    const rows = visible()
    $('#total').textContent = `총 ${rows.length}건 · 선택 ${selected.size}건`
    $('#check-all').checked = rows.length > 0 && rows.every(tr => selected.has(tr.dataset.code))
}
// 검색 버튼(Enter)을 눌러야 조건이 적용된다
search.addEventListener('submit', e => {
    e.preventDefault()
    const { warehouse, category, keyword, onlyShort } = search.elements
    const q = keyword.value.trim().toLowerCase()
    for (const tr of $$('#items tr[data-code]')) {
        const i = items.find(v => v.code === tr.dataset.code)
        tr.hidden = !((warehouse.value === 'all' || i.wh === warehouses.find(w => w.value === warehouse.value).label)
            && (category.value === 'all' || i.category === category.value)
            && (!q || (i.code + i.name).toLowerCase().includes(q))
            && (!onlyShort.checked || status(i.qty, i.safe) !== 'ok'))
    }
    $('#no-items').hidden = visible().length > 0
    // 검색하면 첫 페이지로 돌아간다
    $('.wds-pagination .wds-page:not([aria-label])').click()
    updateTotal()
})
const mark = (tr, on) => {
    $('input', tr).checked = on
    if (on) selected.add(tr.dataset.code)
    else selected.delete(tr.dataset.code)
}
$('#check-all').addEventListener('change', e => {
    selected.clear()
    $$('#items tr[data-code]').forEach(tr => mark(tr, e.target.checked && !tr.hidden))
    updateTotal()
})
$('#items').addEventListener('change', e => {
    mark(e.target.closest('tr'), e.target.checked)
    updateTotal()
})
updateTotal()

// ---------- 회사정보 ----------
let company = {
    name: '비트바이비트 주식회사'
    , bizNo: '123-45-67890'
    , ceo: '홍길동'
    , bizType: '제조업'
    , bizItem: '전자부품'
    , tel: '02-1234-5678'
    , email: 'contact@example.com'
    , address: '서울특별시 중구 세종대로 110'
    , memo: ''
}

const companyModal = $('#company'), companyForm = $('form', companyModal)
const fields = () => Object.fromEntries(Object.keys(company).map(k => [k, companyForm.elements[k].value]))
function checkCompany() {
    const form = fields()
    const errors = {
        name: !form.name.trim() ? '회사명을 입력하세요' : ''
        , bizNo: !/^\d{3}-\d{2}-\d{5}$/.test(form.bizNo) ? '000-00-00000 형식으로 입력하세요' : ''
        , ceo: !form.ceo.trim() ? '대표자명을 입력하세요' : ''
    }
    for (const [name, message] of Object.entries(errors)) {
        const input = companyForm.elements[name]
        input.classList.toggle('wds-input-error', !!message)
        input.nextElementSibling.textContent = message
    }
    const invalid = Object.values(errors).some(Boolean)
    $('button:not([type])', companyForm).disabled = invalid || Object.keys(form).every(k => form[k] === company[k])
    return !invalid
}
$('#items').addEventListener('click', e => {
    if (!e.target.closest('[data-company]')) return
    for (const [k, v] of Object.entries(company)) companyForm.elements[k].value = v
    checkCompany()
    companyModal.showModal()
})
companyForm.addEventListener('input', checkCompany)
companyForm.addEventListener('submit', e => {
    e.preventDefault()
    if (!checkCompany()) return
    company = fields()
    companyModal.close()
})

// ---------- 클레임 채팅 ----------
const STATE = {
    open: { label: '접수', color: 'red' }
    , doing: { label: '처리중', color: 'orange' }
    , done: { label: '완료', color: 'green' }
}
const claims = [
    { id: 1, customer: '한빛정밀', title: '베어링 6204ZZ 소음 발생', date: '12-28', state: 'open', messages: [
        { me: false, text: '어제 받은 베어링에서 소음이 납니다.', time: '09:12' }
        , { me: true, text: '불편을 드려 죄송합니다. 로트 번호를 알려주시겠어요?', time: '09:15' }
        , { me: false, text: 'L2412-07 입니다. 교환 가능한가요?', time: '09:18' }
        , { me: true, text: '확인 후 오늘 중으로 안내드리겠습니다.', time: '09:20' }
    ] }
    , { id: 2, customer: '대성산업', title: '냉연강판 표면 스크래치', date: '12-27', state: 'doing', messages: [
        { me: false, text: '강판 3매에 스크래치가 있습니다.', time: '14:02' }
        , { me: true, text: '사진 한 장 부탁드립니다.', time: '14:10' }
        , { me: false, text: '방금 메일로 보냈습니다.', time: '14:22' }
        , { me: true, text: '사진 확인했습니다. 대체품 출고 준비 중입니다.', time: '14:30' }
    ] }
    , { id: 3, customer: '우진테크', title: '제어 보드 v2 수량 부족 납품', date: '12-24', state: 'doing', messages: [
        { me: false, text: '20개 주문했는데 18개만 왔습니다.', time: '11:05' }
        , { me: true, text: '출고 내역 확인해 보겠습니다.', time: '11:12' }
        , { me: false, text: '부족분은 이번 주 안에 필요합니다.', time: '11:15' }
        , { me: true, text: '누락된 2개는 내일 바로 발송하겠습니다.', time: '11:40' }
    ] }
    , { id: 4, customer: '서림기계', title: '모터 유닛 A형 납기 지연', date: '12-20', state: 'done', messages: [
        { me: false, text: '납기가 언제쯤 될까요?', time: '10:00' }
        , { me: true, text: '12월 22일 도착 예정입니다.', time: '10:08' }
        , { me: false, text: '확인했습니다. 감사합니다.', time: '10:10' }
    ] }
]

let claimId = claims[0].id
const chat = $('#chat'), log = $('#log')
const avatar = name => `<span class="wds-avatar wds-avatar-square" style="--size: 32px">${esc(name.slice(0, 1))}</span>`
function renderClaims() {
    const claim = claims.find(c => c.id === claimId)
    $('#claim-count').textContent = `클레임 ${claims.length}`
    $('#claim-title').textContent = `${claim.customer} · ${claim.title}`
    $('#claims').innerHTML = claims.map(c => `<button type="button" class="wds-list-cell wds-list-cell-full wds-list-cell-interactive wds-list-cell-ellipsis${c.id === claimId ? ' wds-list-cell-selected' : ''}" aria-pressed="${c.id === claimId}" data-id="${c.id}">
        <div class="wds-list-cell-side">${avatar(c.customer)}</div>
        <div class="wds-list-cell-body"><div class="wds-list-cell-head"><span class="wds-list-cell-title">${esc(c.title)}</span></div><p class="wds-list-cell-desc">${esc(c.customer)} · ${c.date}</p></div>
        <div class="wds-list-cell-side">${badge(STATE[c.state])}</div>
    </button>`).join('')
    log.innerHTML = claim.messages.map(m => `<div class="flex items-start gap-1.5${m.me ? ' flex-row-reverse' : ''}">
        ${m.me ? '' : avatar(claim.customer)}
        <div class="flex max-w-[75%] flex-col gap-0.5 ${m.me ? 'items-end' : 'items-start'}">
            <span class="typo-caption2 text-fg-neutral-tertiary">${m.time}</span>
            <p class="break-words rounded-ctl-md px-3 py-2 typo-label1 ${m.me ? 'bg-blue-500 text-white' : 'bg-surface-neutral-tertiary text-fg-neutral-primary'}">${esc(m.text)}</p>
        </div>
    </div>`).join('')
    log.scrollTop = log.scrollHeight
}
const push = (target, me, text) => {
    target.messages.push({ me, text, time: new Date().toTimeString().slice(0, 5) })
    renderClaims()
}
$('#claims').addEventListener('click', e => {
    const cell = e.target.closest('[data-id]')
    if (!cell || Number(cell.dataset.id) === claimId) return
    claimId = Number(cell.dataset.id)
    chat.reset()
    $('button', chat).disabled = true
    renderClaims()
})
chat.addEventListener('input', () => { $('button', chat).disabled = !chat.elements.text.value.trim() })
chat.addEventListener('submit', e => {
    e.preventDefault()
    const text = chat.elements.text.value.trim()
    if (!text) return
    const target = claims.find(c => c.id === claimId)
    chat.reset()
    $('button', chat).disabled = true
    push(target, true, text)
    // 샘플용 자동 응답. 그 사이 다른 클레임을 골라도 보낸 대화에 붙는다
    setTimeout(() => push(target, false, '네, 확인했습니다.'), 800)
})
renderClaims()

// ---------- 부서 · 직원 ----------
let depts = [
    { id: 1, name: '영업팀' }
    , { id: 2, name: '생산팀' }
    , { id: 3, name: '물류팀' }
    , { id: 4, name: '품질관리팀' }
]
let staff = [
    { id: 1, deptId: 1, name: '김민준', position: '팀장', tel: '010-1111-2001' }
    , { id: 2, deptId: 1, name: '이서연', position: '대리', tel: '010-1111-2002' }
    , { id: 3, deptId: 2, name: '박도윤', position: '과장', tel: '010-1111-2003' }
    , { id: 4, deptId: 2, name: '최지우', position: '사원', tel: '010-1111-2004' }
    , { id: 5, deptId: 3, name: '정하준', position: '대리', tel: '010-1111-2005' }
    , { id: 6, deptId: 4, name: '강수아', position: '과장', tel: '010-1111-2006' }
]

let deptId = 1
let editing = null   // 수정 중인 id, 신규 등록이면 null
const deptModal = $('#dept-modal'), empModal = $('#emp-modal')
const deptForm = $('form', deptModal), empForm = $('form', empModal)

function renderOrg() {
    const dept = depts.find(d => d.id === deptId)
    const members = staff.filter(s => s.deptId === deptId)
    $('#depts').innerHTML = depts.map(d => `<button type="button" class="wds-list-cell wds-list-cell-full wds-list-cell-interactive${d.id === deptId ? ' wds-list-cell-selected' : ''}" aria-pressed="${d.id === deptId}" data-id="${d.id}">
        <div class="wds-list-cell-body"><span class="wds-list-cell-title">${esc(d.name)}</span></div>
        <div class="wds-list-cell-side"><span class="typo-label2 text-fg-neutral-tertiary">${staff.filter(s => s.deptId === d.id).length}명</span></div>
    </button>`).join('')
    $('#staff-title').textContent = dept ? `직원관리 · ${dept.name}` : '직원관리'
    $('#staff').innerHTML = members.map(s => `<tr data-id="${s.id}">
        <td>${esc(s.name)}</td><td>${esc(s.position)}</td><td>${esc(s.tel)}</td>
        <td><div class="flex justify-end gap-1">
            <button type="button" class="wds-btn wds-xs wds-btn-text wds-gray" data-act="edit">수정</button>
            <button type="button" class="wds-btn wds-xs wds-btn-text wds-red" data-act="remove">삭제</button>
        </div></td>
    </tr>`).join('') || '<tr><td colspan="4" class="text-center text-fg-neutral-tertiary">데이터가 없습니다</td></tr>'
    $('#dept-edit').disabled = !dept
    $('#emp-add').disabled = !dept
    $('#dept-remove').disabled = !dept || members.length > 0
}

// 필수 입력이 비어 있으면 저장 버튼을 막는다
const validate = form => { $('button:not([type])', form).disabled = !form.elements.name.value.trim() }
function openForm(modal, title, values) {
    const form = $('form', modal)
    $('.wds-modal-title', modal).textContent = title
    for (const [k, v] of Object.entries(values)) form.elements[k].value = v
    validate(form)
    modal.showModal()
}
function editDept(d) {
    editing = d?.id ?? null
    openForm(deptModal, d ? '부서 수정' : '부서 등록', { name: d?.name ?? '' })
}
function editEmp(s) {
    editing = s?.id ?? null
    empForm.elements.deptId.innerHTML = depts.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join('')
    openForm(empModal, s ? '직원 수정' : '직원 등록', { deptId: s?.deptId ?? deptId, name: s?.name ?? '', position: s?.position ?? '', tel: s?.tel ?? '' })
}
$('#depts').addEventListener('click', e => {
    const cell = e.target.closest('[data-id]')
    if (!cell) return
    deptId = Number(cell.dataset.id)
    renderOrg()
})
$('#dept-add').addEventListener('click', () => editDept())
$('#dept-edit').addEventListener('click', () => editDept(depts.find(d => d.id === deptId)))
$('#dept-remove').addEventListener('click', () => {
    if (!confirm(`'${depts.find(d => d.id === deptId).name}' 부서를 삭제할까요?`)) return
    depts = depts.filter(d => d.id !== deptId)
    deptId = depts[0]?.id ?? null
    renderOrg()
})
$('#emp-add').addEventListener('click', () => editEmp())
$('#staff').addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act
    if (!act) return
    const s = staff.find(v => v.id === Number(e.target.closest('tr').dataset.id))
    if (act === 'edit') return editEmp(s)
    if (!confirm(`'${s.name}' 직원을 삭제할까요?`)) return
    staff = staff.filter(v => v.id !== s.id)
    renderOrg()
})
for (const form of [deptForm, empForm]) form.addEventListener('input', () => validate(form))
deptForm.addEventListener('submit', e => {
    e.preventDefault()
    const name = deptForm.elements.name.value.trim()
    if (!name) return
    if (editing === null) {
        deptId = nextId(depts)
        depts.push({ id: deptId, name })
    } else depts.find(d => d.id === editing).name = name
    deptModal.close()
    renderOrg()
})
empForm.addEventListener('submit', e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(empForm))
    data.name = data.name.trim()
    data.deptId = Number(data.deptId)
    if (!data.name) return
    if (editing === null) staff.push({ id: nextId(staff), ...data })
    else Object.assign(staff.find(s => s.id === editing), data)
    empModal.close()
    renderOrg()
})
renderOrg()
