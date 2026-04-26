document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.loader');
    const successState = document.querySelector('.success-state');
    const header = document.querySelector('.header');
    const newMsgBtn = document.getElementById('newMsgBtn');

    // Validation patterns
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    // Show error
    const showError = (input, message) => {
        const formControl = input.parentElement;
        formControl.classList.remove('success');
        formControl.classList.add('error');
        const errorMsg = formControl.querySelector('.error-msg');
        errorMsg.textContent = message;
    };

    // Show success
    const showSuccess = (input) => {
        const formControl = input.parentElement;
        formControl.classList.remove('error');
        formControl.classList.add('success');
        const errorMsg = formControl.querySelector('.error-msg');
        errorMsg.textContent = '';
    };

    // Validate Input functions
    const validateName = () => {
        const value = nameInput.value.trim();
        if (value === '') {
            showError(nameInput, 'حقل الاسم مطلوب');
            return false;
        } else if (value.length < 3) {
            showError(nameInput, 'الاسم يجب أن يكون 3 أحرف على الأقل');
            return false;
        } else {
            showSuccess(nameInput);
            return true;
        }
    };

    const validateEmail = () => {
        const value = emailInput.value.trim();
        if (value === '') {
            showError(emailInput, 'حقل البريد الإلكتروني مطلوب');
            return false;
        } else if (!emailRegex.test(value)) {
            showError(emailInput, 'صيغة البريد الإلكتروني غير صحيحة');
            return false;
        } else {
            showSuccess(emailInput);
            return true;
        }
    };

    const validateMessage = () => {
        const value = messageInput.value.trim();
        if (value === '') {
            showError(messageInput, 'حقل الرسالة مطلوب');
            return false;
        } else if (value.length < 10) {
            showError(messageInput, 'الرسالة يجب أن تكون 10 أحرف على الأقل');
            return false;
        } else {
            showSuccess(messageInput);
            return true;
        }
    };

    // Real-time validation
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    // Form Submittion
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {
            // Simulate API Call
            submitBtn.disabled = true;
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');

            setTimeout(() => {
                // Success
                form.classList.add('hidden');
                header.classList.add('hidden');
                successState.classList.remove('hidden');

                // Reset form
                form.reset();
                nameInput.parentElement.classList.remove('success');
                emailInput.parentElement.classList.remove('success');
                messageInput.parentElement.classList.remove('success');
                
                // Reset button
                submitBtn.disabled = false;
                btnText.classList.remove('hidden');
                loader.classList.add('hidden');

            }, 1500);
        }
    });

    // New Message Button
    newMsgBtn.addEventListener('click', () => {
        successState.classList.add('hidden');
        form.classList.remove('hidden');
        header.classList.remove('hidden');
        nameInput.focus();
    });
});
