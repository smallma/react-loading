import React, { Component } from 'react';
import * as svgSources from './svg';

export default class Loading extends Component {
  constructor(props) {
    super(props);
    this.state = { delayed: props.delay > 0 };
  }

  componentDidMount() {
    if (this.state.delayed) {
      this._timeout = setTimeout(() => this.setState({ delayed: false }), this.props.delay);
    }
  }

  componentWillUnmount() {
    this._timeout && clearTimeout(this._timeout);
  }

  render() {
    const type = this.state.delayed ? 'blank' : this.props.type;
    const svg = svgSources[type];
    const style = {
      fill: this.props.color,
      height: this.props.height,
      width: this.props.width
    };

    return React.createElement('div', { style, dangerouslySetInnerHTML: { __html: svg } });
  }
}
Loading.defaultProps = {
  color: '#fff',
  delay: 1000,
  height: 64,
  type: 'balls',
  width: 64
};
