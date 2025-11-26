import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "Lionel Messi",
        bio: "Professional football player, considered one of the greatest of all time.",
        imgSrc: "https://www.baltana.com/files/wallpapers-23/Lionel-Messi-Wallpaper-2880x1800-58770.jpg",
        profession: "Footballer"
      },
      shows: true,
      timeElapsed: 0 // ✅ champ pour stocker le temps écoulé en secondes
    };
  }

  // ✅ cycle de vie : démarrage du timer
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        timeElapsed: prevState.timeElapsed + 1
      }));
    }, 1000); // incrémente chaque seconde
  }

  // ✅ cycle de vie : nettoyage du timer
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  render() {
    return (
      <div className="App">
        <header className="App-header">
          {/* Bouton toggle */}
          <button onClick={this.toggleShow}>
            {this.state.shows ? "Hide Profile" : "Show Profile"}
          </button>

          {/* Affichage conditionnel */}
          {this.state.shows && (
            <div>
              <img src={this.state.Person.imgSrc} className="App-logo" alt="logo" />
              <h2>{this.state.Person.fullName}</h2>
              <p>{this.state.Person.bio}</p>
              <p><strong>Profession:</strong> {this.state.Person.profession}</p>
              <p><strong>Time since mounted:</strong> {this.state.timeElapsed} seconds</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
