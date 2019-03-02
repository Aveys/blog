import * as React from 'react';
import styled from "@emotion/styled";

interface FloatingMenuItemProps {
    action : any,
    icon: string,
    href: string
}

const FloatingMenuIconDiv = styled.a`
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
	color: #e7711b;
	vertical-align: middle;
	a {
	    text-decoration: none;
	}
`;
class FloatingMenuItem extends React.Component<FloatingMenuItemProps> {

    handleClick() {
        this.props.action();
    }

    render() {

        return (<div
            onClick={this.handleClick.bind(this)}
            className="floating-menu-item">
            <FloatingMenuIconDiv href={this.props.href}><MaterialIconsI
              className="material-icons">{this.props.icon}</MaterialIconsI></FloatingMenuIconDiv>
        </div>);
    }
}

export default FloatingMenuItem;