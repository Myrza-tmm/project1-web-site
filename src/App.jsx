import React, { useState } from 'react';

import ForgetPassword from './components/ForgetPassword';
import Login from './components/Login';
import NumberVerification from './components/NumberVerification';
import ResetPassword from './components/ResetPassword';
import Registration from './components/Registration';
import SelectCity from './components/SelectCity';
import MainPage from './components/MainPage';
import ProfilePage from './components/ProfilePage';
import Services from './components/Services';
import Journal from './components/Journal';
import Shedule from './components/Shedule';
import PersonalInfo from './components/PersonalInfo';
import Notifications from './components/Notifications';
import Settings from './components/Settings';
import Help from './components/Help';
import GpaCalculator from './components/GpaCalculator';
import Surveys from './components/Surveys';
import Dormitory from './components/Dormitory';
import Announcements from './components/Announcements';
import QRScanner from './components/QRScanner';
import Tasks from './components/Tasks';
import Exams from './components/Exams';

export default function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });

  if (page === 'login') {
    return (
      <Login
        onBack={() => setPage('login')}
        onForgetPassword={() => setPage('forget')}
        onRegister={() => setPage('registration')}
        onContinue={(loggedUser) => {
          setUser(loggedUser);
          setPage('mainpage');
        }}
      />
    );
  }

  if (page === 'registration') {
    return (
      <Registration
        onBack={() => setPage('login')}
        onContinue={() => setPage('selectcity')}
      />
    );
  }

  if (page === 'selectcity') {
    return (
      <SelectCity
        onBack={() => setPage('registration')}
        onContinue={() => setPage('mainpage')}
      />
    );
  }

  if (page === 'mainpage') {
    return (
      <MainPage
        onBack={() => setPage('login')}
        onContinue={() => setPage('services')}
        onProfile={() => setPage('profile')}
        onServices={() => setPage('services')}
        onSchedule={() => setPage('shedule')}
        onJournal={() => setPage('journal')}
        onQR={() => setPage('qr')}
        onTasks={() => setPage('tasks')}
        onExams={() => setPage('exams')}
        onNotif={() => setPage('main-notif')}
      />
    );
  }

  if (page === 'profile') {
    return (
      <ProfilePage
        user={user}
        onBack={() => setPage('mainpage')}
        onPersonalInfo={() => setPage('personal')}
        onNotifications={() => setPage('notifications')}
        onSettings={() => setPage('settings')}
        onHelp={() => setPage('help')}
        onLogout={() => {
          setUser(null);
          localStorage.removeItem('user');
          setPage('login');
        }}
      />
    );
  }

  if (page === 'personal') {
    return <PersonalInfo user={user} onBack={() => setPage('profile')} />;
  }

  if (page === 'notifications') {
    return <Notifications onBack={() => setPage('profile')} />;
  }

  
  if (page === 'main-notif') {
    return <Notifications onBack={() => setPage('mainpage')} />;
  }

  if (page === 'settings') {
    return <Settings onBack={() => setPage('profile')} />;
  }

  if (page === 'help') {
    return <Help onBack={() => setPage('profile')} />;
  }

  if (page === 'services') {
    return (
      <Services
        onBack={() => setPage('mainpage')}
        onGpa={() => setPage('gpa')}
        onSurveys={() => setPage('surveys')}
        onDorm={() => setPage('dorm')}
        onNews={() => setPage('news')}
      />
    );
  }

  if (page === 'gpa') return <GpaCalculator onBack={() => setPage('services')} />;
  if (page === 'surveys') return <Surveys onBack={() => setPage('services')} />;
  if (page === 'dorm') return <Dormitory onBack={() => setPage('services')} />;
  if (page === 'news') return <Announcements onBack={() => setPage('services')} />;

  if (page === 'shedule') {
    return <Shedule onBack={() => setPage('mainpage')} />;
  }

  if (page === 'journal') {
    return <Journal onBack={() => setPage('mainpage')} />;
  }

  
  if (page === 'qr') {
    return <QRScanner onBack={() => setPage('mainpage')} />;
  }

  if (page === 'tasks') {
    return <Tasks onBack={() => setPage('mainpage')} />;
  }

  if (page === 'exams') {
    return <Exams onBack={() => setPage('mainpage')} />;
  }

  if (page === 'forget') {
    return (
      <ForgetPassword
        onBack={() => setPage('login')}
        onContinue={() => setPage('verification')}
      />
    );
  }

  if (page === 'verification') {
    return (
      <NumberVerification
        onBack={() => setPage('forget')}
        onContinue={() => setPage('password')}
      />
    );
  }

  if (page === 'password') {
    return (
      <ResetPassword
        onBack={() => setPage('verification')}
        onContinue={() => setPage('login')}
      />
    );
  }

  return null;
}