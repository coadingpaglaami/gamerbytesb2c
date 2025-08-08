'use client'

import React, { useEffect } from 'react'

export default function page() {

    async function test() {
        const formdata = new FormData();
        formdata.append('email', 'hello@gmail.com');
        formdata.append('name', 'adfasdf');
        formdata.append('password', 'asdfasdf');
        formdata.append('confirm_password', 'asdfasdf');
        const res = await fetch('https://b2b-b2c-romerrivero1-1.onrender.com/api/signup/', {
            method: 'POST',
            body: formdata,
            credentials: 'include'
        });
        console.log(res.statusText)
        const data = await res.json();
        console.log(data);
    }


    useEffect(() => {
        test()
    }, [])
    return (
        <div>page</div>
    )
}
