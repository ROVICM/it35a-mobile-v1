<<<<<<< HEAD
import { IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, IonTitle, IonToolbar } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route } from "react-router";
import Feed from "./home-tabs/Feed";
import Favorites from "./home-tabs/Favorites";
import Search from "./home-tabs/Search";
import { bookOutline, search, star } from "ionicons/icons";
const Home: React.FC = () => {
  const tabs = [
    {name: "Feed", tab: 'feed',url: "/app/home/feed", icon:bookOutline},
    {name: "Search", tab: 'search',url: "/app/home/search", icon:search},
    {name: "Favorites", tab: 'favorites',url: "/app/home/favorites", icon:star},
    ]

    return (
        <IonReactRouter>
          <IonTabs>
          <IonTabBar slot="bottom">
            <IonToolbar>
              <IonTitle>Tabs</IonTitle>
            </IonToolbar>
            {tabs.map((tab, index) => (
              <IonTabButton key={index} tab={tab.tab} href={tab.url}>
                <IonIcon icon={tab.icon} />
                <IonLabel>{tab.name}</IonLabel>
              </IonTabButton>
            ))}

          </IonTabBar>
          <IonRouterOutlet>
            <Route exact path="/app/home/feed" component={Feed} />
            <Route exact path="/app/home" />
            <Redirect to="/app/home/feed" />
            
            <Route exact path="/app/home/search" component={Search} />
            <Route exact path="/app/home/favorites" component={Favorites} />
          </IonRouterOutlet>
          </IonTabs>
        </IonReactRouter>
    );
};
=======
import {IonContent,IonHeader,IonPage,IonTitle,IonToolbar,IonButtons,IonMenuButton} from '@ionic/react';

import ExploreContainer from '../components/ExploreContainer';
import FabComponent from '../components/FabComponent';
import ModalComponent from '../components/ModalComponent';

import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Home</IonTitle>
          </IonToolbar>
        </IonHeader>

        <ExploreContainer />
        <ModalComponent />
        <FabComponent />
      </IonContent>
    </IonPage>
  );
};

>>>>>>> 18e721a2075a2cea21c5d96d59905197bb7b2ef4
export default Home;