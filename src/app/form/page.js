"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

import { IMaskInput } from "react-imask";

import cx from "classnames";

export default function Form() {
    const router = useRouter();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [message, setMessage] = useState('');

    const [sendFormStatus, setSendFormStatus] = useState(0);
    const [inputError, setInputError] = useState(null);
    const [inputErrorStatus, setInputErrorStatus] = useState(null);

    const [activeBtn, setActiveBtn] = useState(false);
    // Função para validar telefone brasileiro
    const validatePhone = (phone) => {
        if (!phone.trim()) {
            return 'Telefone é obrigatório';
        }
        
        const phoneDigits = phone.replace(/\D/g, '');
    
        if (phoneDigits.length < 10 || phoneDigits.length > 11) {
            return 'Telefone deve ter 10 ou 11 dígitos';
        }

        const validDDDs = [
            '11', '12', '13', '14', '15', '16', '17', '18', '19',
            '21', '22', '24', '27', '28',
            '31', '32', '33', '34', '35', '37', '38',
            '41', '42', '43', '44', '45', '46', '47', '48', '49',
            '51', '53', '54', '55',
            '61', '62', '63', '64', '65', '66', '67', '68', '69',
            '71', '73', '74', '75', '77', '79',
            '81', '82', '83', '84', '85', '86', '87', '88', '89',
            '91', '92', '93', '94', '95', '96', '97', '98', '99'
        ];
        
        const ddd = phoneDigits.substring(0, 2);
        if (!validDDDs.includes(ddd)) {
            return 'DDD inválido. Verifique se o código de área está correto';
        }
        
        if (phoneDigits.length === 11) {
            const numberAfterDDD = phoneDigits.substring(2);
            if (numberAfterDDD.charAt(0) !== '9') {
                return 'Número de celular deve começar com 9';
            }
        }
        
        return null;
    };


    const sendContact = async () => {
        const errors = {};
        const errorStatus = {};

        if (!nome.trim()) {
            errors.name = 'Nome é obrigatório';
            errorStatus.name = true;
        }

        if (!email.trim()) {
            errors.email = 'E-mail é obrigatório';
            errorStatus.email = true;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.email = 'E-mail inválido';
            errorStatus.email = true;
        }

        const phoneValidation = validatePhone(telefone);
        if (phoneValidation) {
            errors.phone = phoneValidation;
            errorStatus.phone = true;
        }

        // Se há erros, mostrar e parar
        if (Object.keys(errors).length > 0) {
            setInputError(errors);
            setInputErrorStatus(errorStatus);
            setStatusButton(2);
            return;
        }

        const contact = {
            name: nome, 
            email,
            phone: telefone,
            message: message || '',
        };

        setSendFormStatus(1);
        
        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(contact),
            });

            const data = await response.json();

            if (data.success) {
                setNome('');
                setEmail('');
                setTelefone('');
                setMessage('');
                
                setStatusButton(3);
                // setTimeout(() => {
                //     router.push('/redirecionamento-zauhy-advocacia.html');
                // }, 1500);
            } else {
                throw new Error(data.message || 'Erro ao enviar email');
            }
        } catch (err) {
            console.error('Erro:', err);
            setInputError({ general: err.message || 'Erro ao enviar mensagem. Tente novamente.' });
            setInputErrorStatus({ general: true });
            setStatusButton(2);
        }
    }

    const removeError = input => {
        setInputErrorStatus({ ...inputErrorStatus, [input]: null });
        setInputError({ ...inputError, [input]: null });
    }

    const setStatusButton = id => {
        setSendFormStatus(id);
        setTimeout(() => {
            setSendFormStatus(0);
        }, 3000);
    }

    return (
        <>
            
                <section className="py-0 md:py-20 text-center px-0 md:px-4 mb-10" id="contato">
                    <div className="container px-0 rounded-[32px]">
                        <div className="py-2 rounded-[32px]">
                            <label className={cx('relative input', {'error': inputErrorStatus?.name})}>
                                <span className={cx("input_error text-left w-full text-black md:text-white font-bold mb-2 inline-block")}>Nome Completo</span>
                                <input 
                                    className="w-full text-white" 
                                    type="text" 
                                    placeholder="Qual é o seu nome?" 
                                    value={nome} 
                                    onChange={e => {
                                        setNome(e.target.value);
                                        if (e.target.value.trim()) {
                                            removeError('name');
                                        }
                                    }} 
                                    onFocus={() => removeError('name')} 
                                />
                                <span className="text-error">{inputError?.name}</span>
                            </label>
                         
                            <label className={cx('relative input mb-4', {'error': inputErrorStatus?.email})}>
                                <span className={cx("input_error text-black md:text-white w-full text-left font-bold mb-2 inline-block")}>E-mail</span>
                                <input 
                                    className="w-full" 
                                    type="email" 
                                    placeholder="Seu melhor e-mail" 
                                    value={email} 
                                    onChange={e => {
                                        setEmail(e.target.value);
                                        if (e.target.value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value)) {
                                            removeError('email');
                                        }
                                    }} 
                                    onFocus={() => removeError('email')} 
                                />
                                <span className="text-error">{inputError?.email}</span>
                            </label>

                            <label className={cx('relative input mb-4', {'error': inputErrorStatus?.phone})}>
                                <span className={cx("input_error text-black md:text-white w-full text-left font-bold mb-2 inline-block")}>Telefone</span>
                                <IMaskInput
                                    className="w-full"
                                    type="text"
                                    mask={[
                                        { mask: "(00) 0000-0000" },
                                        { mask: "(00) 00000-0000" }
                                    ]}
                                    placeholder="Ex: (11) 99999-9999"
                                    value={telefone}
                                    onAccept={(value) => {
                                        setTelefone(value);
                                        const phoneValidation = validatePhone(value);
                                        if (!phoneValidation) {
                                            removeError('phone');
                                        }
                                    }}
                                    onFocus={() => removeError('phone')}
                                />
                                <span className="text-error">{inputError?.phone}</span>
                            </label>

                            <label className={cx('relative input mb-8', {'error': inputErrorStatus?.message})}>
                                <span className={cx("input_error text-black md:text-white w-full text-left font-bold mb-2 inline-block")}>Mensagem</span>
                                <textarea className="w-full" rows={4} placeholder="Escreva sua mensagem aqui" value={message} onChange={e => setMessage(e.target.value)} onFocus={() => removeError('message')} />
                                <span className="text-error">{inputError?.message}</span>
                            </label>
                           
                            <div className="mb-6">
                                {/* <label className="flex items-center relative cursor-pointer">
                                    <input 
                                    type="checkbox" 
                                    className="opacity-0 peer hidden" 
                                    onChange={e => setActiveBtn(e.target.checked)} 
                                    />
                                    <i className={cx("mr-2 !text-neutral-medium text-[20px]", {
                                        "fa-solid fa-square-check" : activeBtn, 
                                        "fa-regular fa-square" : !activeBtn
                                    })}></i>
                                    <p className="text-black md:text-[#EFEFED] text-left"> 
                                        Ao selecionar isso, você concorda com a <Link href="/politica-de-privacidade" className="text-black md:text-white underline"> Política de Privacidade.</Link>
                                    </p>
                                </label> */}
                            </div>



                            <div className={""}>
                                {/* { !activeBtn ? <button className="btn-primary-medium cursor-not-allowed opacity-[0.4] !w-full bg-neutral-medium md:bg-transparent" disabled >Enviar Mensagem</button> :  */}
                                <>
                                    {(sendFormStatus === 0) && (
                                        <button 
                                            className="btn-primary-medium !w-full bg-neutral-medium md:bg-transparent hover:scale-105 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl" 
                                            onClick={() => sendContact()}
                                        >
                                            <i className="fa-solid fa-paper-plane mr-2"></i>
                                            Enviar Mensagem
                                        </button>
                                    )}
                                    {(sendFormStatus === 1) && (
                                        <button className="btn-primary-medium !w-full !bg-[#F0F0F0] !border-[#F0F0F0] !text-black">
                                            <div className="flex items-center justify-center">
                                                <div className="flex space-x-1 mr-3">
                                                    <div className="w-2 h-2 bg-gray-600 rounded-full loading-dots" style={{ animationDelay: '0ms' }}></div>
                                                    <div className="w-2 h-2 bg-gray-600 rounded-full loading-dots" style={{ animationDelay: '200ms' }}></div>
                                                    <div className="w-2 h-2 bg-gray-600 rounded-full loading-dots" style={{ animationDelay: '400ms' }}></div>
                                                </div>
                                                Enviando...
                                            </div>
                                        </button>
                                    )}
                                    {(sendFormStatus === 2) && (
                                        <button className="btn-primary-medium !w-full !bg-[#ec2300] !border-[#ec2300] animate-shake">
                                            <i className="fa-regular fa-circle-xmark mr-2 animate-pulse"></i>
                                            Valide os campos
                                        </button>
                                    )}
                                    {(sendFormStatus === 3) && (
                                        <button className="btn-primary-medium !w-full !bg-[#1DB24E] !border-[#1DB24E]">
                                            <i className="fa-regular fa-circle-check mr-2 animate-pulse"></i>
                                            Mensagem enviada!
                                        </button>
                                    )}
                                </>
                            </div>

                        </div>
                    </div>
                </section>
            
        </>
    )
}