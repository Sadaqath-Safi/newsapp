import React, { Component } from 'react'

export class NewsItem extends Component {

 handleImageError = (e) => {
  e.target.src = "https://wpassets.halowaypoint.com/wp-content/2026/12/FF_Clean.jpg";
}
   
  render() {
    let {title,description,imgurl,newsurl,author,date,source}=this.props
    return (
      
      <div>
 

       <div className="card" ><span className="position-absolute top-0 end-0 badge rounded-pill bg-danger"
    style={{ zIndex: 1 }}>{source}</span>
 <img src={!imgurl ? "https://placehold.co/600x400?text=News" : imgurl} onError={this.handleImageError} className="card-img-top" alt="News" />
  <div className="card-body">
   <h5 className="card-title">{title}
  </h5>
    <p className="card-text">{description}</p>
      <p className="card-text"><small className="text-danger">By {!author?"Unknown":author} on {new Date(date).toGMTString()}</small></p>
    <a href={newsurl} target='_blank' rel="noreferrer" className="btn btn-dark">Read more</a>
  </div>
</div>
      </div>
    )
  }
}

export default NewsItem
