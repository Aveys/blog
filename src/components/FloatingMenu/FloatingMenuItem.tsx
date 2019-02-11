import * as React from 'react';
import styled from "@emotion/styled";

interface FloatingMenuItemProps {
    action : any,
    label : string,
    icon: string
}

const FloatingMenuIconDiv = styled.div`
    display: inline-block;
	width: 42px;
	height: 42px;
	line-height: 42px;
	vertical-align: middle;
	background: #FFF;
	border-radius:100px;
	border: none;
	text-align: center;
	box-shadow: 2px 2px 15px 1px #93918D;`;

const MaterialIconsI = styled.i`
    font-size: 32px;
	color: #000;
	vertical-align: middle;
`;
class FloatingMenuItem extends React.Component<FloatingMenuItemProps> {

    handleClick() {
        this.props.action();
    }

    render() {

        let label;

        if (this.props.label) {
            label = <label>{this.props.label}</label>;
        }

        return (<div
            onClick={this.handleClick.bind(this)}
            className="floating-menu-item">
            {label}
            <FloatingMenuIconDiv><MaterialIconsI className="material-icons">{this.props.icon}</MaterialIconsI></FloatingMenuIconDiv>
        </div>);
    }
}

export default FloatingMenuItem;