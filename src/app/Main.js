'use client'
import { StoreProvider } from '@/store/StoreProvider';
import React from 'react';

export default class Main extends React.Component { // Export Main Component, inherit React class

    constructor() {  
        super();
        console.log("Constructor - 1");
    }

    render() { // Class Component lifecycle
        console.log("Render - 2");

        return <div className='container-fluid'>
            <StoreProvider>{this.props.children}</StoreProvider>
        </div>
    }
}