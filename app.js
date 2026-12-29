(() => {
  'use strict';

  const STORAGE_KEY = 'phan-site-v1';
  const HOUR = 3600 * 1000;
  const DAY = 24 * HOUR;

  const CATEGORIES = {
    announce: { label: '公告', en: 'NOTICE' },
    calling: { label: '预告状', en: 'CALLING' },
    request: { label: '求助', en: 'REQUEST' },
    chat: { label: '闲聊', en: 'CHAT' },
  };

  const seedNow = Date.now();

  const SEED_POSTS = [
    {
      id: 'seed-announce',
      category: 'announce',
      title: '欢迎来到怪盗论坛！',
      author: 'JOKER',
      authorTag: '站长',
      pinned: true,
      time: seedNow - 3 * DAY,
      content:
        '这里是心之怪盗团的秘密基地。\n你可以在这里贴出预告状、发出求助，或者只是随便聊聊。\n\n留言只保存在你自己的浏览器里，不会上传到任何服务器——所以，尽管说出真心话吧。\n\n【怪盗守则】\n· 友善发言，不攻击其他怪盗\n· 不留真实姓名、住址等隐私\n· 遇到扭曲的大人？那就写一张预告状\n\n那么——Take your heart！',
      likes: 12,
      views: 128,
      replies: [
        { id: 'r-seed-1', author: '月光下的猫', time: seedNow - 3 * DAY + 2 * HOUR, content: '沙发！前排报到，怪盗团万岁！' },
        { id: 'r-seed-2', author: '咖啡与咖喱', time: seedNow - 3 * DAY + 5 * HOUR, content: '这个论坛的排版有内味了，我喜欢。' },
      ],
    },
    {
      id: 'seed-calling-1',
      category: 'calling',
      title: '致偷走我睡眠的家伙',
      author: '夜行怪盗',
      time: seedNow - 5 * HOUR,
      content:
        '致每晚让我刷手机到凌晨三点的「你」：\n\n你那被惰性支配的心，我们已经看透了。今晚十二点，我们会前来取走你的『怠惰』。\n\n做好觉悟吧。',
      likes: 7,
      views: 64,
      replies: [
        { id: 'r-seed-3', author: '月光下的猫', time: seedNow - 4.2 * HOUR, content: '笑死，这张预告状是发给我自己的吧。' },
        { id: 'r-seed-4', author: 'JOKER', authorTag: '站长', time: seedNow - 3.6 * HOUR, content: '收到。今晚行动，记得早点睡。' },
      ],
    },
    {
      id: 'seed-request-1',
      category: 'request',
      title: '怎样才能让拖延症悔改？',
      author: '月光下的猫',
      time: seedNow - 9 * HOUR,
      content:
        '每次打开书本，手就会自动摸向手机……明明知道该学习了，却总是拖到最后一刻。\n\n求怪盗团出手，偷走我的拖延症吧！',
      likes: 5,
      views: 51,
      replies: [
        { id: 'r-seed-5', author: '咖啡与咖喱', time: seedNow - 8 * HOUR, content: '把手机寄存在我这里，包治百病。' },
        { id: 'r-seed-6', author: '企鹅先生', time: seedNow - 7.2 * HOUR, content: '先从五分钟开始吧，别一上来就挑战三小时。' },
      ],
    },
    {
      id: 'seed-chat-1',
      category: 'chat',
      title: '雨天的四轩茶屋，是不是最有感觉？',
      author: '咖啡与咖喱',
      time: seedNow - DAY - HOUR,
      content:
        '下雨的时候坐在卢布朗的卡座里，点一杯热咖啡，听着雨声发呆……简直不想回到现实世界。\n\n你们最喜欢哪个场景？',
      likes: 8,
      views: 73,
      replies: [
        { id: 'r-seed-7', author: '夜行怪盗', time: seedNow - DAY + 2 * HOUR, content: '必须是阁楼的沙发！' },
        { id: 'r-seed-8', author: '学生会长', time: seedNow - DAY + 4 * HOUR, content: '秀尽学园的屋顶，夕阳的时候。' },
      ],
    },
    {
      id: 'seed-calling-2',
      category: 'calling',
      title: '期末考试的支配者，觉悟吧',
      author: '学生会长',
      time: seedNow - DAY - 4 * HOUR,
      content:
        '致把知识点藏起来的期末考试大人：\n\n你那扭曲的『支配』之心，我们已经看穿了。本周五，怪盗团将潜入图书馆，把你的重点笔记全部偷走。\n\n全员及格，就是我们的预告。',
      likes: 11,
      views: 90,
      replies: [
        { id: 'r-seed-9', author: '企鹅先生', time: seedNow - DAY + 5 * HOUR, content: '带我一个，我愿意当后勤。' },
      ],
    },
    {
      id: 'seed-request-2',
      category: 'request',
      title: '想学画画但总是三分钟热度',
      author: '企鹅先生',
      time: seedNow - 2 * DAY,
      content: '买了一堆画具，画了两次就放在角落吃灰。有没有什么办法能坚持下去？各位怪盗给点建议吧。',
      likes: 6,
      views: 44,
      replies: [
        { id: 'r-seed-10', author: '月光下的猫', time: seedNow - 2 * DAY + HOUR, content: '每天只画十分钟，先别管画得好不好。' },
        { id: 'r-seed-11', author: '咖啡与咖喱', time: seedNow - 2 * DAY + 3 * HOUR, content: '画完发到论坛来，我们给你点赞监督！' },
      ],
    },
  ];

  /* ---------------------------------------------------------------- helpers */

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function formatTime(ts) {
    const diff = Date.now() - ts;
    if (diff < 0) return '刚刚';
    if (diff < 60 * 1000) return '刚刚';
    if (diff < HOUR) return `${Math.floor(diff / (60 * 1000))} 分钟前`;
    if (diff < DAY) return `${Math.floor(diff / HOUR)} 小时前`;
    if (diff < 7 * DAY) return `${Math.floor(diff / DAY)} 天前`;
    const d = new Date(ts);
    return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
  }

  function avatarFor(name) {
    const n = String(name || '').trim() || '?';
    if (n === 'JOKER') return { char: '★', cls: 'avatar-red' };
    let hash = 0;
    for (const ch of n) hash = (hash * 31 + ch.codePointAt(0)) % 997;
    const cls = ['avatar-ink', 'avatar-red', 'avatar-gold'][hash % 3];
    return { char: [...n][0], cls };
  }

  function safeId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  /* ------------------------------------------------------------------ state */

  function loadState() {
    const empty = { posts: [], meta: {}, replies: {} };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      const posts = Array.isArray(parsed.posts)
        ? parsed.posts.filter(
            (p) =>
              p &&
              typeof p.id === 'string' &&
              typeof p.title === 'string' &&
              typeof p.content === 'string' &&
              typeof p.author === 'string' &&
              typeof p.time === 'number' &&
              CATEGORIES[p.category]
          )
        : [];
      return {
        posts,
        meta: parsed.meta && typeof parsed.meta === 'object' ? parsed.meta : {},
        replies: parsed.replies && typeof parsed.replies === 'object' ? parsed.replies : {},
      };
    } catch {
      return empty;
    }
  }

  let state = loadState();
  let activeFilter = 'all';
  let currentThreadId = null;
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable (private mode / quota) — keep working in memory */
    }
  }

  function allPosts() {
    return [...state.posts, ...SEED_POSTS];
  }

  function findPost(id) {
    return allPosts().find((p) => p.id === id) || null;
  }

  function getMeta(id) {
    return state.meta[id] || { likes: 0, views: 0, liked: false };
  }

  function ensureMeta(id) {
    if (!state.meta[id]) state.meta[id] = { likes: 0, views: 0, liked: false };
    return state.meta[id];
  }

  function likeCount(post) {
    return post.likes + (getMeta(post.id).likes || 0);
  }

  function viewCount(post) {
    return post.views + (getMeta(post.id).views || 0);
  }

  function getReplies(post) {
    const extra = Array.isArray(state.replies[post.id]) ? state.replies[post.id] : [];
    return [...(post.replies || []), ...extra].sort((a, b) => a.time - b.time);
  }

  function replyCount(post) {
    const extra = Array.isArray(state.replies[post.id]) ? state.replies[post.id] : [];
    return (post.replies ? post.replies.length : 0) + extra.length;
  }

  /* ---------------------------------------------------------------- render */

  const threadList = document.getElementById('threadList');
  const threadDialog = document.getElementById('threadDialog');
  const threadPanel = document.getElementById('threadPanel');
  const postDialog = document.getElementById('postDialog');

  function sortedPosts() {
    return allPosts()
      .filter((p) => activeFilter === 'all' || p.category === activeFilter)
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.time - a.time);
  }

  function threadCard(post, index) {
    const cat = CATEGORIES[post.category] || CATEGORIES.chat;
    const liked = Boolean(getMeta(post.id).liked);
    const av = avatarFor(post.author);
    return `
      <article class="thread${post.pinned ? ' pinned' : ''}" data-open="${esc(post.id)}" tabindex="0" role="button" aria-label="查看帖子：${esc(post.title)}" style="--i:${Math.min(index, 8)}">
        <div class="thread-top">
          <span class="chip chip-${post.category}">${esc(cat.label)}</span>
          ${post.pinned ? '<span class="chip chip-pin">★ 置顶</span>' : ''}
          <time class="thread-time" datetime="${new Date(post.time).toISOString()}">${esc(formatTime(post.time))}</time>
        </div>
        <h3 class="thread-title">${esc(post.title)}</h3>
        <p class="thread-excerpt">${esc(post.content.replace(/\s+/g, ' '))}</p>
        <div class="thread-foot">
          <div class="thread-author-box">
            <span class="avatar ${av.cls}" aria-hidden="true">${esc(av.char)}</span>
            <span class="thread-author">${esc(post.author)}</span>
            ${post.authorTag ? `<span class="badge-admin">${esc(post.authorTag)}</span>` : ''}
          </div>
          <div class="thread-meta">
            <span class="thread-stat">回复 <b>${replyCount(post)}</b></span>
            <span class="thread-stat">浏览 <b>${viewCount(post)}</b></span>
            <button type="button" class="like-btn${liked ? ' liked' : ''}" data-action="like" data-id="${esc(post.id)}" aria-pressed="${liked}" title="${liked ? '取消支援' : '支援此帖'}">
              <span aria-hidden="true">♥</span><span>${liked ? '已支援' : '支援'}</span><span>${likeCount(post)}</span>
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderThreads() {
    const posts = sortedPosts();
    if (!posts.length) {
      threadList.innerHTML = `
        <div class="empty-state">
          <strong>这里空空如也……</strong>
          <p>还没有这一类的帖子，来贴第一张预告状吧！</p>
          <button type="button" class="btn btn-red" data-action="open-composer" data-category="calling"><span>＋ 发布新帖</span></button>
        </div>`;
      return;
    }
    threadList.innerHTML = posts.map((post, i) => threadCard(post, i)).join('');
  }

  function renderFilters() {
    const posts = allPosts();
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const key = btn.dataset.filter;
      const count = key === 'all' ? posts.length : posts.filter((p) => p.category === key).length;
      const num = btn.querySelector('.num');
      if (num) num.textContent = String(count);
      const active = key === activeFilter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderStats() {
    const posts = allPosts();
    const totalReplies = posts.reduce((sum, p) => sum + replyCount(p), 0);
    const totalViews = posts.reduce((sum, p) => sum + viewCount(p), 0);
    document.getElementById('statPosts').textContent = String(posts.length);
    document.getElementById('statReplies').textContent = String(totalReplies);
    document.getElementById('statViews').textContent = String(totalViews);
  }

  function renderAll() {
    renderFilters();
    renderThreads();
    renderStats();
  }

  /* ------------------------------------------------------------ thread view */

  function replyHtml(reply) {
    const av = avatarFor(reply.author);
    return `
      <article class="reply">
        <span class="avatar avatar-sm ${av.cls}" aria-hidden="true">${esc(av.char)}</span>
        <div class="reply-main">
          <div class="reply-top">
            <span class="reply-author">${esc(reply.author)}</span>
            ${reply.authorTag ? `<span class="badge-admin">${esc(reply.authorTag)}</span>` : ''}
            ${reply.custom ? '<span class="badge-you">你</span>' : ''}
            <time datetime="${new Date(reply.time).toISOString()}">${esc(formatTime(reply.time))}</time>
          </div>
          <p class="reply-content">${esc(reply.content)}</p>
        </div>
      </article>`;
  }

  function renderThreadDetail(preserveDraft) {
    const post = currentThreadId ? findPost(currentThreadId) : null;
    if (!post) {
      threadPanel.innerHTML = '';
      return;
    }

    const draftAuthor = preserveDraft && document.getElementById('replyAuthor')
      ? document.getElementById('replyAuthor').value
      : '';
    const draftContent = preserveDraft && document.getElementById('replyContent')
      ? document.getElementById('replyContent').value
      : '';

    const cat = CATEGORIES[post.category] || CATEGORIES.chat;
    const liked = Boolean(getMeta(post.id).liked);
    const av = avatarFor(post.author);
    const replies = getReplies(post);
    const repliesHtml = replies.length
      ? replies.map(replyHtml).join('')
      : '<p class="no-replies">还没有回复——来当第一个回应的怪盗吧。</p>';

    threadPanel.innerHTML = `
      <button type="button" class="modal-close modal-close-float" data-action="close-thread" aria-label="关闭帖子">×</button>
      <header class="detail-head">
        <div class="detail-top">
          <span class="chip chip-${post.category}">${esc(cat.label)}</span>
          ${post.pinned ? '<span class="chip chip-pin">★ 置顶</span>' : ''}
          <span class="detail-kicker">${esc(cat.en)} · THREAD</span>
        </div>
        <h2 class="detail-title">${esc(post.title)}</h2>
        <div class="detail-meta">
          <span class="avatar ${av.cls}" aria-hidden="true">${esc(av.char)}</span>
          <span class="detail-author">${esc(post.author)}</span>
          ${post.authorTag ? `<span class="badge-admin">${esc(post.authorTag)}</span>` : ''}
          <time datetime="${new Date(post.time).toISOString()}">${esc(formatTime(post.time))}</time>
          <span class="detail-views">浏览 ${viewCount(post)}</span>
          <button type="button" class="like-btn detail-like${liked ? ' liked' : ''}" data-action="like" data-id="${esc(post.id)}" aria-pressed="${liked}" title="${liked ? '取消支援' : '支援此帖'}">
            <span aria-hidden="true">♥</span><span>${liked ? '已支援' : '支援'}</span><span>${likeCount(post)}</span>
          </button>
        </div>
      </header>
      <div class="detail-content">${esc(post.content)}</div>
      <section class="replies" aria-label="回复">
        <div class="replies-head">
          <h3>回复</h3>
          <span class="replies-count">${replies.length}</span>
          <span class="replies-en">REPLIES</span>
        </div>
        <div class="reply-list" id="replyList">${repliesHtml}</div>
        <form class="reply-form" id="replyForm">
          <p class="reply-form-title">留下你的回复 <span>/ REPLY</span></p>
          <div class="field">
            <label for="replyAuthor">怪盗代号 <span class="opt">可不填</span></label>
            <input class="input" id="replyAuthor" name="author" type="text" maxlength="16" autocomplete="off" placeholder="无名怪盗" value="${esc(draftAuthor)}">
          </div>
          <div class="field">
            <label for="replyContent">回复内容 <span class="req">*</span></label>
            <textarea class="textarea textarea-sm" id="replyContent" name="content" rows="3" maxlength="300" required placeholder="写下你的想法…">${esc(draftContent)}</textarea>
          </div>
          <div class="reply-actions">
            ${post.custom ? `<button type="button" class="link-danger" data-action="delete-post" data-id="${esc(post.id)}">撤回此帖</button>` : '<span></span>'}
            <button type="submit" class="btn btn-red btn-sm"><span>送出回复 →</span></button>
          </div>
        </form>
      </section>`;
  }

  function syncScrollLock() {
    document.body.classList.toggle('no-scroll', threadDialog.open || postDialog.open);
  }

  function openThread(id) {
    const post = findPost(id);
    if (!post) return;
    currentThreadId = id;
    const meta = ensureMeta(id);
    meta.views = (meta.views || 0) + 1;
    saveState();
    renderAll();
    renderThreadDetail(false);
    if (!threadDialog.open) threadDialog.showModal();
    syncScrollLock();
    threadPanel.scrollTop = 0;
  }

  function toggleLike(id, source) {
    const post = findPost(id);
    if (!post) return;
    const meta = ensureMeta(id);
    meta.liked = !meta.liked;
    meta.likes = meta.liked ? 1 : 0;
    saveState();
    renderAll();
    if (threadDialog.open && currentThreadId === id) renderThreadDetail(true);
    if (source === 'detail') {
      const btn = threadPanel.querySelector('.detail-like');
      if (btn) btn.focus({ preventScroll: true });
    } else {
      const btn = threadList.querySelector(`.like-btn[data-id="${id}"]`);
      if (btn) btn.focus({ preventScroll: true });
    }
    showToast(meta.liked ? '已送出支援 ♥' : '已收回了支援');
  }

  let pendingDeleteId = null;
  let pendingDeleteTimer = null;

  function deletePost(id) {
    const post = findPost(id);
    if (!post || !post.custom) return;
    state.posts = state.posts.filter((p) => p.id !== id);
    delete state.meta[id];
    delete state.replies[id];
    saveState();
    currentThreadId = null;
    if (threadDialog.open) threadDialog.close();
    renderAll();
    showToast('预告状已撤回');
  }

  function requestDelete(btn, id) {
    const post = findPost(id);
    if (!post || !post.custom) return;
    if (pendingDeleteId !== id) {
      pendingDeleteId = id;
      btn.textContent = '再点一次确认撤回';
      window.clearTimeout(pendingDeleteTimer);
      pendingDeleteTimer = window.setTimeout(() => {
        pendingDeleteId = null;
        if (btn.isConnected) btn.textContent = '撤回此帖';
      }, 3000);
      return;
    }
    pendingDeleteId = null;
    window.clearTimeout(pendingDeleteTimer);
    deletePost(id);
  }

  /* ------------------------------------------------------------- composer */

  const postForm = document.getElementById('postForm');
  const postAuthor = document.getElementById('postAuthor');
  const postTitle = document.getElementById('postTitle');
  const postContent = document.getElementById('postContent');
  const postCount = document.getElementById('postCount');

  function updateCounters() {
    postCount.textContent = String(postContent.value.length);
  }

  function openComposer(defaultCategory) {
    postForm.reset();
    if (defaultCategory) {
      const radio = postForm.querySelector(`input[name="category"][value="${defaultCategory}"]`);
      if (radio) radio.checked = true;
    }
    updateCounters();
    if (!postDialog.open) postDialog.showModal();
    syncScrollLock();
    requestAnimationFrame(() => postTitle.focus());
  }

  postContent.addEventListener('input', updateCounters);

  postForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const categoryInput = postForm.querySelector('input[name="category"]:checked');
    const category = categoryInput ? categoryInput.value : 'calling';
    const author = (postAuthor.value.trim() || '无名怪盗').slice(0, 16);
    const title = postTitle.value.trim().slice(0, 40);
    const content = postContent.value.trim().slice(0, 600);
    if (!title || !content) {
      (title ? postContent : postTitle).focus();
      showToast('标题和内容都要写哦');
      return;
    }
    const post = {
      id: `u-${safeId()}`,
      category: CATEGORIES[category] ? category : 'calling',
      title,
      author,
      content,
      time: Date.now(),
      likes: 0,
      views: 0,
      custom: true,
    };
    state.posts.unshift(post);
    saveState();
    postForm.reset();
    updateCounters();
    if (postDialog.open) postDialog.close();
    activeFilter = 'all';
    renderAll();

    const card = threadList.querySelector(`.thread[data-open="${post.id}"]`);
    if (card) {
      card.classList.add('flash');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => card.classList.remove('flash'), 1600);
      card.focus({ preventScroll: true });
    }
    showToast('预告状已贴出，怪盗团收到了！');
  });

  /* ---------------------------------------------------------------- toast */

  const toastEl = document.getElementById('toast');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  /* -------------------------------------------------------------- dialogs */

  [threadDialog, postDialog].forEach((dlg) => {
    dlg.addEventListener('close', () => {
      syncScrollLock();
      if (dlg === threadDialog) currentThreadId = null;
    });
    dlg.addEventListener('click', (event) => {
      if (event.target === dlg) dlg.close();
    });
  });

  threadDialog.addEventListener('submit', (event) => {
    if (!event.target || event.target.id !== 'replyForm') return;
    event.preventDefault();
    const post = currentThreadId ? findPost(currentThreadId) : null;
    if (!post) return;
    const authorInput = document.getElementById('replyAuthor');
    const contentInput = document.getElementById('replyContent');
    const author = (authorInput.value.trim() || '无名怪盗').slice(0, 16);
    const content = contentInput.value.trim().slice(0, 300);
    if (!content) {
      contentInput.focus();
      showToast('写点什么再送出吧');
      return;
    }
    if (!Array.isArray(state.replies[post.id])) state.replies[post.id] = [];
    state.replies[post.id].push({
      id: `r-${safeId()}`,
      author,
      time: Date.now(),
      content,
      custom: true,
    });
    saveState();
    renderAll();
    renderThreadDetail(false);
    const list = document.getElementById('replyList');
    if (list && list.lastElementChild) {
      list.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const nextInput = document.getElementById('replyContent');
    if (nextInput) nextInput.focus({ preventScroll: true });
    showToast('回复已送达！');
  });

  /* --------------------------------------------------------------- events */

  function setFilter(key) {
    activeFilter = key === 'all' || CATEGORIES[key] ? key : 'all';
    renderFilters();
    renderThreads();
  }

  function scrollToBoard() {
    const board = document.getElementById('board');
    if (board) board.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'like') {
        event.preventDefault();
        const inDialog = Boolean(actionEl.closest('#threadDialog'));
        toggleLike(actionEl.dataset.id, inDialog ? 'detail' : 'list');
        return;
      }
      if (action === 'open-composer') {
        event.preventDefault();
        openComposer(actionEl.dataset.category || 'calling');
        return;
      }
      if (action === 'close-thread') {
        event.preventDefault();
        threadDialog.close();
        return;
      }
      if (action === 'close-composer') {
        event.preventDefault();
        postDialog.close();
        return;
      }
      if (action === 'view-announce') {
        event.preventDefault();
        setFilter('announce');
        scrollToBoard();
        return;
      }
      if (action === 'view-all') {
        event.preventDefault();
        setFilter('all');
        scrollToBoard();
        return;
      }
      if (action === 'delete-post') {
        event.preventDefault();
        requestDelete(actionEl, actionEl.dataset.id);
        return;
      }
    }

    const filterEl = event.target.closest('[data-filter]');
    if (filterEl) {
      setFilter(filterEl.dataset.filter);
      return;
    }

    const openEl = event.target.closest('[data-open]');
    if (openEl) {
      openThread(openEl.dataset.open);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('button, a, input, textarea, select')) return;
    const card = target.closest('[data-open]');
    if (!card) return;
    event.preventDefault();
    openThread(card.dataset.open);
  });

  /* ------------------------------------------------------------------ init */

  renderAll();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  window.setTimeout(() => threadList.classList.add('settled'), 1400);
})();
