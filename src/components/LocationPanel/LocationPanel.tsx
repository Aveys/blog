import * as React from 'react';
import FloatingMenu from './FloatingMenu';
import LocationMap from './LocationMap';
import styled from '@emotion/styled';
import { css } from 'emotion';
import moment from 'moment';

const ModalDiv = styled.div`
    width: 
    :before {
        content: "";
        position: absolute;
        display: none;
        background-color: rgba(0,0,0,.8);
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
    }
    .modal-container{
        display:none;
    }
    :target:before {
        display: block;
    }
    :target .modal-container {
        display: block;
        top: 20%;
        -webkit-transform: translate(-50%, 0%);
        -ms-transform: translate(-50%, 0%);
        transform: translate(-50%, 0%);
    }
`;
const ModalContainerDiv = styled.div`
    z-index: 99999999;
    position: absolute;
    background-color: #fff;
    width: 70%;
    left: 50%;
    padding: 20px;
    border-radius: 5px;
    transform: translate(-50%, -200%);
    transition: transform 200ms ease-out;
    box-shadow: rgba(39,44,49,0.06) 8px 14px 38px, rgba(39,44,49,0.03) 1px 3px 8px;
`;
const ModalCss = css`
#modal-close {}
`;

const DateMAJ = styled.i`
  float: right;
  padding-top: 10px;
`;

const Divider = styled.hr`
margin: 0
margin-block-end: 7.5px;
margin-block-start 7.5px;
`;

const CloseIcon = styled.i`
  float: right;
  .cross-close {
    color: #000;
    
  }
 .cross-close:hover {
      color: #26a6ed;
      text-decoration: none;
    }
`;

interface LocationPanelProps {
  name: string,
  updatedAt: object,
  place: string
}

interface LocationPanelState {
  width: number;
  toggled: boolean;
}

class LocationPanel extends React.Component<LocationPanelProps, LocationPanelState> {
  private getRectsInterval: any;

  constructor(props: Readonly<LocationPanelProps>) {
    super(props);
    this.state = {
      width: 0,
      toggled: false,
    };
    this.getRectsInterval = undefined;
    this.handler = this.handler.bind(this);
  }

  formatingDate(): string {
    const date = moment(this.props.updatedAt);
    return date.format('DD-MM-YYYY');
  }


  componentDidMount(): void {
    this.getRectsInterval = setInterval(() => {
      this.setState(state => {
        const el = document.getElementsByClassName('modal-container')[0];
        if (el && el !== undefined) {
          const width = el.getBoundingClientRect().width;
          if (width > 1 && width !== state.width) {
            const size = width - 40;
            return { width: size, toggled: this.state.toggled };
          }
        }
      });
    });
  }

  componentWillUnmount(): void {
    clearInterval(this.getRectsInterval);
  }

  handler(): void {
    this.setState(state => {
      return { width: state.width, toggled: !state.toggled };
    });
  }

  render(): React.ReactNode {
    return (
      <div css={ModalCss}>
        <ModalDiv className="modal" id="locationPanel">
          <ModalContainerDiv className="modal-container">
            <h3> Je suis actuellement <b>{this.props.name}</b><CloseIcon className="material-icons"><a
              href="#modal-close" className="cross-close" onClick={this.handler}>clear</a></CloseIcon></h3>
            <Divider/>
            <LocationMap width={this.state.width} height={300} place={this.props.place}/>
            <p><DateMAJ>Mis à jour le {this.formatingDate()}</DateMAJ></p>
          </ModalContainerDiv>
        </ModalDiv>
        <FloatingMenu toggled={this.state.toggled} parentToggled={this.handler}/>
      </div>);
  }
}

export default LocationPanel;