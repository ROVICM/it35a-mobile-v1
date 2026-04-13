import {IonPage,IonHeader,IonToolbar,IonTitle,IonContent,IonSplitPane,IonMenu,IonRouterOutlet,IonMenuToggle,IonIcon,IonItem,IonButton} from "@ionic/react";

import { Redirect, Route } from "react-router-dom";
import Home from "./Home";
<<<<<<< HEAD
import About from "./About";
=======
>>>>>>> 18e721a2075a2cea21c5d96d59905197bb7b2ef4
import { homeOutline, logOutOutline } from "ionicons/icons";

const Menu: React.FC = () => {

  const paths = [
<<<<<<< HEAD
    { name: 'Home', url: '/app/home', icon: homeOutline },
    { name: 'About', url: '/app/about', icon: homeOutline }
=======
    { name: 'Home', url: '/app/home', icon: homeOutline }
>>>>>>> 18e721a2075a2cea21c5d96d59905197bb7b2ef4
  ];

  return (
    <IonPage>
      <IonSplitPane contentId="main">

        {/* SIDE MENU */}
        <IonMenu contentId="main">
          <IonHeader>
            <IonToolbar>
              <IonTitle>Menu</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonContent>
            {paths.map((item, index) => (
              <IonMenuToggle key={index}>
                <IonItem routerLink={item.url} routerDirection="forward">
                  <IonIcon icon={item.icon} slot="start" />
                  {item.name}
                </IonItem>
              </IonMenuToggle>
            ))}

<<<<<<< HEAD
            <IonButton routerLink="/app/home" routerDirection="forward" expand="full">
              <IonIcon icon={homeOutline} slot="start" />
              Home
            </IonButton>

            <IonButton routerLink="/app/about" routerDirection="forward" expand="full">
            About
            </IonButton>

=======
>>>>>>> 18e721a2075a2cea21c5d96d59905197bb7b2ef4
            <IonButton routerLink="/" routerDirection="back" expand="full">
              <IonIcon icon={logOutOutline} slot="start" />
              Logout
            </IonButton>
          </IonContent>
        </IonMenu>

        {/* MAIN CONTENT */}
        <IonRouterOutlet id="main">
          <Route exact path="/app/home" component={Home} />
          <Route exact path="/app">
            <Redirect to="/app/home" />
          </Route>
        </IonRouterOutlet>

      </IonSplitPane>
    </IonPage>
  );
};

export default Menu;