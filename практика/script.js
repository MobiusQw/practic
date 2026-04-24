const items = document.querySelectorAll(".faq-item");
items.forEach(item => {
    item.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});



const links = document.querySelectorAll('.sidebar-menu a');
links.forEach(link => {
    link.addEventListener('click', function () {
        links.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});



document.addEventListener('DOMContentLoaded', function () {
    const checkboxes = document.querySelectorAll('.checkbox');
    checkboxes.forEach(box => {
        box.addEventListener('click', function () {
            const lesson = this.closest('.lesson');
            const status = lesson.querySelector('.status');
            lesson.classList.toggle('done');
            if (lesson.classList.contains('done')) {
                this.src = 'images/check.svg';

                if (!status) {
                    const span = document.createElement('span');
                    span.className = 'status';
                    span.textContent = 'Пройдено';
                    lesson.appendChild(span);
                }
            } else {
                this.src = 'images/empty.svg';

                if (status) status.remove();
            }
        });
    });
});

const buttons = document.querySelectorAll('.type');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

const groupHeader = document.querySelector('.group-header');

groupHeader.addEventListener('click', () => {
    groupHeader.parentElement.classList.toggle('active');
});

document.querySelectorAll('.checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
        if (cb.classList.contains('active')) {
            cb.src = 'images/empty.svg';
            cb.classList.remove('active');
        } else {
            cb.src = 'images/check.svg';
            cb.classList.add('active');
        }
    });
});