function $id(id){return document.getElementById(id)}

document.addEventListener('DOMContentLoaded', ()=>{
  const ownerEl = $id('owner')
  const repoEl = $id('repo')
  const pathEl = $id('path')
  const messageEl = $id('message')
  const tokenEl = $id('token')
  const saveTokenEl = $id('saveToken')
  const codeEl = $id('code')
  const saveBtn = $id('save')
  const statusEl = $id('status')

  chrome.storage.local.get(['owner','repo','token'], (res)=>{
    if(res.owner) ownerEl.value = res.owner
    if(res.repo) repoEl.value = res.repo
    if(res.token) tokenEl.value = res.token
  })

  function setStatus(msg, ok){
    statusEl.textContent = msg || ''
    statusEl.style.color = ok ? 'green' : 'crimson'
  }

  saveBtn.addEventListener('click', async ()=>{
    const owner = ownerEl.value.trim()
    const repo = repoEl.value.trim()
    const path = pathEl.value.trim()
    const message = messageEl.value.trim() || 'Add file from extension'
    const token = tokenEl.value.trim()
    const code = codeEl.value
    const saveToken = saveTokenEl.checked

    if(!owner || !repo || !path || !token){ setStatus('请填写 owner/repo/path/token', false); return }

    setStatus('保存中...')

    try{
      // encode utf-8 to base64
      const base64 = btoa(unescape(encodeURIComponent(code)))
      const url = `https://api.github.com/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`
      const body = { message, content: base64 }

      const resp = await fetch(url, {
        method: 'PUT',
        headers: {
          'Authorization': `token ${token}`,
          'Accept': 'application/vnd.github+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      const data = await resp.json()
      if(resp.ok){
        setStatus('已保存到 GitHub', true)
        const storeObj = { owner, repo }
        if(saveToken) storeObj.token = token
        chrome.storage.local.set(storeObj)
      } else {
        const msg = data && data.message ? data.message : `HTTP ${resp.status}`
        setStatus('保存失败: ' + msg, false)
      }
    }catch(err){
      setStatus('请求出错: ' + err.message, false)
    }
  })
})
