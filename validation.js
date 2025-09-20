const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    header.style.background = window.pageYOffset > 100 ?
        'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)';
});

class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.setupValidation();
    }

    setupValidation() {
        this.form?.addEventListener('submit', (e) => this.handleSubmit(e));

        this.form?.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => this.clearError(field));
        });
    }

    validateField(field) {
        const { name, value } = field;
        let error = '';

        switch (name) {
            case 'nombre':
                if (!value.trim()) error = 'El nombre es requerido';
                else if (value.length < 2) error = 'Mínimo 2 caracteres';
                break;
            case 'email':
                if (!value.trim()) error = 'El email es requerido';
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Email inválido';
                break;
            case 'tipo':
                if (!value) error = 'Selecciona un tipo de proyecto';
                break;
            case 'mensaje':
                if (!value.trim()) error = 'El mensaje es requerido';
                else if (value.length < 10) error = 'Mínimo 10 caracteres';
                break;
        }

        if (error) {
            this.showError(field, error);
            return false;
        } else {
            this.showSuccess(field);
            return true;
        }
    }

    showError(field, message) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');

        formGroup.classList.add('error');
        formGroup.classList.remove('success');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    showSuccess(field) {
        const formGroup = field.closest('.form-group');
        formGroup.classList.add('success');
        formGroup.classList.remove('error');
        formGroup.querySelector('.error-message').classList.remove('show');
    }

    clearError(field) {
        const formGroup = field.closest('.form-group');
        formGroup.classList.remove('error');
        formGroup.querySelector('.error-message').classList.remove('show');
    }

    async handleSubmit(e) {
        e.preventDefault();

        const fields = this.form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;

        fields.forEach(field => {
            if (!this.validateField(field)) isValid = false;
        });

        if (!isValid) return;

        const submitBtn = this.form.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'block';

        setTimeout(() => {
            document.getElementById('formSuccess').style.display = 'block';
            this.form.reset();

            submitBtn.disabled = false;
            btnText.style.display = 'block';
            btnLoader.style.display = 'none';

            setTimeout(() => {
                document.getElementById('formSuccess').style.display = 'none';
            }, 5000);
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new FormValidator('contactForm');
});