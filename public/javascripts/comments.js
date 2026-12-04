(function () {
    var form = document.getElementById('comment-form');
    var formStatus = document.getElementById('form-status');
    var listStatus = document.getElementById('list-status');
    var list = document.getElementById('comment-list');
    var pagination = document.getElementById('pagination');
    var prevBtn = document.getElementById('prev-page');
    var nextBtn = document.getElementById('next-page');
    var pageInfo = document.getElementById('page-info');
    var currentPage = 1;
    var totalPages = 1;

    var submitBtn = form.querySelector('button[type="submit"]');
    var submitting = false;

    // The server stores escaped text, so decode it to plain text and
    // insert it with textContent so it can never run as HTML.
    function decode(str) {
        return new DOMParser().parseFromString(str, 'text/html').documentElement.textContent;
    }

    function timeAgo(iso) {
        var seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
        if (seconds < 60) return 'just now';
        var units = [['day', 86400], ['hour', 3600], ['minute', 60]];
        for (var i = 0; i < units.length; i++) {
            var count = Math.floor(seconds / units[i][1]);
            if (count >= 1) {
                if (units[i][0] === 'day' && count > 30) {
                    return new Date(iso).toLocaleDateString();
                }
                return count + ' ' + units[i][0] + (count === 1 ? '' : 's') + ' ago';
            }
        }
    }

    function renderComments(comments) {
        list.textContent = '';
        comments.forEach(function (c) {
            var li = document.createElement('li');
            li.className = 'comment';
            var article = document.createElement('article');
            var author = document.createElement('h3');
            author.textContent = decode(c.name);
            var time = document.createElement('time');
            time.setAttribute('datetime', c.created_at);
            time.textContent = timeAgo(c.created_at);
            var body = document.createElement('p');
            body.textContent = decode(c.message);
            article.append(author, time, body);
            li.appendChild(article);
            list.appendChild(li);
        });
    }

    function loadComments(page) {
        listStatus.textContent = 'Loading comments...';
        return fetch('/api/comments?page=' + page)
            .then(function (res) {
                if (!res.ok) throw new Error('bad response');
                return res.json();
            })
            .then(function (data) {
                currentPage = data.page;
                totalPages = data.totalPages;
                renderComments(data.comments);
                listStatus.textContent = data.total === 0 ? 'No comments yet. Be the first!' : '';
                pagination.hidden = totalPages <= 1;
                pageInfo.textContent = 'Page ' + currentPage + ' of ' + totalPages;
                prevBtn.disabled = currentPage <= 1;
                nextBtn.disabled = currentPage >= totalPages;
            })
            .catch(function () {
                list.textContent = '';
                pagination.hidden = true;
                listStatus.textContent = "We couldn't load comments right now. Please try again in a moment.";
            });
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (submitting) return;
        var name = form.elements.name.value.trim();
        var message = form.elements.message.value.trim();
        if (!name || !message) {
            formStatus.textContent = 'Please enter both your name and a comment.';
            return;
        }
        submitting = true;
        submitBtn.disabled = true;
        formStatus.textContent = 'Posting...';
        fetch('/api/comments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: name, message: message })
        })
            .then(function (res) {
                return res.json().then(function (data) {
                    if (!res.ok) throw new Error(data.error || 'Something went wrong.');
                    return data;
                });
            })
            .then(function () {
                form.reset();
                formStatus.textContent = 'Thanks! Your comment was posted.';
                return loadComments(1);
            })
            .catch(function (err) {
                var offline = err instanceof TypeError;
                formStatus.textContent = offline
                    ? "We couldn't reach the server. Please try again in a moment."
                    : err.message;
            })
            .finally(function () {
                submitting = false;
                submitBtn.disabled = false;
            });
    });

    prevBtn.addEventListener('click', function () { loadComments(currentPage - 1); });
    nextBtn.addEventListener('click', function () { loadComments(currentPage + 1); });

    loadComments(1);
})();