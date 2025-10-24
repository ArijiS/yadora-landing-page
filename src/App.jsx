import React from 'react'
import "./App.css"
// app layout
import Page from './components/sections/Page';
//header
import Header from './components/sections/Header';
import Navigation from './components/sections/Navigation/Navigation';
import Hero from './components/sections/Hero';
//main section
import MainSection from './components/sections/MainSection';
import Dashboard from './components/sections/Dashboard';
import AppStatistics from './components/sections/AppStatistics';
import Features from './components/sections/Features';
import Pricing from './components/sections/Pricing/Pricing';
import Testimonials from './components/sections/Testimonials/Testimonials';
import CTA from './components/sections/CTA';
//footer
import Footer from './components/sections/Footer';

import Modal from './components/UI/Modal';
import MoreInformation from "./components/UI/MoreInformation";

import { useState } from 'react';


const App = () => {

  const [currentModal, setCurrentModal] = useState("");

  return (
    <Page>

      <Header>
        <Navigation />
        <Hero/>
      </Header>

      <MainSection>
        <Dashboard />
        <AppStatistics />
        <Features/>
        <Pricing/>
        <Testimonials />
        <CTA setCurrentModal={setCurrentModal}/>
      </MainSection>
      <Footer />

      <Modal modalName="more-information" currentModal={currentModal} setCurrentModal = {setCurrentModal}>
        <MoreInformation/>
      </Modal>
  </Page>
  )
  }

export default App;