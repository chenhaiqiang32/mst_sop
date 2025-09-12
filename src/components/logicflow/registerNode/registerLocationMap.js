import Vue from 'vue'
import LocationReport from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerLocationReport(lf) {
  lf.register('location_map', ({ HtmlNode, HtmlNodeModel }) => {
    class LocationMapNode extends HtmlNode {
      setHtml(rootEl) {
            const { model } = this.props
        const { properties } = this.props.model;
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(LocationReport, {
              props: {
                ...properties,
                 id: model.id
              },
              on: {
                'select-button': (type) => {
                  console.log('select-button', type)
                }
              }
            })
          }
        })
        new Profile().$mount(el)
      }
    }
    class LocationMapNodeModel extends HtmlNodeModel {
      initNodeData(data) {
        super.initNodeData(data)
        this.text.editable = false
        const { width, height, anchorsOffset } = initNodeSize()
        this.width = width
        this.height = height
        this.anchorsOffset = anchorsOffset
      }
    }
    return {
      view: LocationMapNode,
      model: LocationMapNodeModel
    }
  })
}
