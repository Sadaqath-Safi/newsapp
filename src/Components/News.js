import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    country: "us",
    pageSize: 9,
    category: "general",
  };

  static PropsTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  constructor(props) {
    super(props);

    this.state = {
      article: [],
      loading: true,
      page: 1,
      totalResults: 0,
    };
    document.title = `${this.capitalizeFirstLetter(this.props.category)}-Flash News`;
  }
  async UpdateNews() {
    this.props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey} &page=${this.state.page}&pageSize=${this.props.pageSize}`;
    this.setState({ loading: true });
    let data = await fetch(url);
    this.props.setProgress(30);
    let parsedata = await data.json();
    console.log(parsedata);
    this.props.setProgress(70);
    this.setState({
      article: parsedata.articles || [],
      totalResults: parsedata.totalResults || 0,
      loading: false,
    });
    this.props.setProgress(100);
  }

  async componentDidMount() {
    //    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=&page=1&pageSize=${this.props.pageSize}`;
    //    this.setState({loading:true})
    //     let data = await fetch(url);
    //     let parsedata = await data.json();
    //     console.log(parsedata);
    //     this.setState({
    //         article: parsedata.articles || [],
    //         totalResults: parsedata.totalResults || 0,
    //         loading: false
    // });
    this.UpdateNews();
  }

  // handleNextClick = async () => {

  // let page = this.state.page + 1;

  // if (!(page > Math.ceil(this.state.totalResults / this.props.pageSize))){

  //     let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=&page=${page}&pageSize=${this.props.pageSize}`;
  //     this.setState({loading:true})
  //     let data = await fetch(url);
  //     let parsedata = await data.json();

  //     this.setState({
  //         page: page,
  //         article: parsedata.articles,
  //         loading:false
  //     });
  //     this.setState({page:this.state.page+1})
  //     this.UpdateNews();

  // }

  //    handlepreviousClick = async () => {

  // let page = this.state.page - 1;

  // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=&page=${page}&pageSize=${this.props.pageSize}`;
  // this.setState({loading:true})
  // let data = await fetch(url);
  // let parsedata = await data.json();

  // this.setState({
  //     page: page,
  //     article: parsedata.articles,
  //     loading:false
  // });
  // this.setState({page:this.state.page-1})
  // this.UpdateNews();
  // }

  capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };
  fetchmoredata = async () => {
    this.setState({ page: this.state.page + 1 });
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;

    let data = await fetch(url);
    let parsedata = await data.json();
    console.log(parsedata);
    this.setState({
      article: this.state.article.concat(parsedata.articles || []),
      totalResults: parsedata.totalResults || 0,
    });
  };
  render() {
    return (
      <div className="container my-3">
        <h1 className="text-center" style={{ margin: "40px" }}>
          Flash News-Top {this.capitalizeFirstLetter(this.props.category)}{" "}
          Headline{" "}
        </h1>

        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.article.length}
          next={this.fetchmoredata}
          hasMore={this.state.article.length !== this.state.totalResults}
          loader={<Spinner />}
          inverse={true}
        >
          <div className="container">
            <div className="row">
              {this.state.article.map((element) => {
                return (
                  <div className="col-md-4" key={element.url}>
                    <NewsItem
                      title={element.title ? element.title.slice(0, 45) : ""}
                      description={
                        element.description
                          ? element.description.slice(0, 88)
                          : ""
                      }
                      imgurl={element.urlToImage}
                      newsurl={element.url}
                      author={element.author}
                      date={element.publishedAt}
                      source={element.source.name}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </InfiniteScroll>

        {/* <div className="container d-flex justify-content-between my-3">

                <button
                    disabled={this.state.page <= 1}
                    type="button"
                    className="btn btn-dark"
                    onClick={this.handlepreviousClick}
                >
                    &larr; Previous
                </button>

                <button
                    disabled={this.state.page >= Math.ceil(this.state.totalResults / 20)}
                    type="button"
                    className="btn btn-dark"
                    onClick={this.handleNextClick}
                >
                    Next &rarr;
                </button>

            </div> */}
      </div>
    );
  }
}
export default News;
