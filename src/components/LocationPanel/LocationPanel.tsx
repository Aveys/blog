import * as React from 'react';
import FloatingMenu from "./FloatingMenu";
import LocationMap from "./LocationMap";
import styled from "@emotion/styled";
import {css} from "emotion";
import moment from "moment";

const ModalDiv = styled.div`
    width: 
    :before {
        content: "";
        position: fixed;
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
    position: fixed;
    background-color: #fff;
    width: 70%;
    max-width: 400px;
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
  text-align: right;
`;

interface LocationPanelProps {
    name: string,
    updatedAt: object,
    place: string
}


class LocationPanel extends React.Component<LocationPanelProps> {

    formatingDate():string{
      const date = moment(this.props.updatedAt);
      return date.format('DD-MM-YYYY');
    }


    render(): React.ReactNode {
        return (
            <div css={ModalCss}>
                <ModalDiv className="modal" id="locationPanel">
                    <ModalContainerDiv className="modal-container">
                      <p> Je suis actuellement <b>{this.props.name}</b></p>
                        <LocationMap width={640} height={200} place={this.props.place}/>
                      <p><DateMAJ>Mis à jour le {this.formatingDate()}</DateMAJ></p>
                    </ModalContainerDiv>
                </ModalDiv>
                <FloatingMenu/>
            </div>);
    }
}

export default LocationPanel;